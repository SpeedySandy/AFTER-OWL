#!/usr/bin/env node
// AFTER OWL — static product pages
//
// The shop is a React app, so without this every product URL served the same
// empty index.html. Google can run JavaScript eventually, but the link
// unfurlers that actually matter here — WhatsApp, Instagram, Facebook, Signal,
// Slack — never do: they read the raw HTML and give up. A product link shared in
// a chat showed the generic shop preview instead of the piece.
//
// So after the Vite build, every product gets its own real file at
// dist/p/<key>/index.html: same app bundle, but with that product's title,
// description, canonical, Open Graph image and Product JSON-LD already in the
// markup. GitHub Pages serves it directly, no 404 bounce, no JS required for the
// preview. The app then hydrates and takes over as usual.

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildProducts } from '../src/lib/products.js';
import { clamp } from '../src/lib/text.js';
import { GUIDES, guideItems } from '../src/data/guides.js';
import { LEGAL_DOCS, legalEnabled } from '../src/data/legal.js';
import { pick } from '../src/data/content.js';
import { localizeProducts, categoryLabel, registerProductCopy } from '../src/data/catalog-i18n.js';
import { PRODUCT_COPY } from '../src/data/product-copy.js';
import { sortCategories } from '../src/lib/products.js';
import { CATEGORY_INTROS } from '../src/data/content.js';
import { WHATSAPP_NUMBER, INSTAGRAM_HANDLE } from '../src/config.js';
import en from '../src/i18n/en.js';
import es from '../src/i18n/es.js';
import de from '../src/i18n/de.js';

registerProductCopy(PRODUCT_COPY);

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const SITE = 'https://afterowl.shop';
const LANGS = ['en', 'es', 'de'];

const readJSON = async f => JSON.parse(await fs.readFile(f, 'utf8'));
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const [shell, rows, catalog, manifest] = await Promise.all([
  fs.readFile(path.join(dist, 'index.html'), 'utf8'),
  readJSON(path.join(root, 'src/data/sheet-snapshot.json')),
  readJSON(path.join(root, 'src/data/catalog.json')),
  readJSON(path.join(root, 'src/data/image-manifest.json')),
]);

const products = buildProducts(rows, catalog, manifest, '/');

// Pages exist once per language: /p/<key> (English), /es/p/<key> and
// /de/p/<key>, and the same for the homepage, guides and legal pages. Link
// unfurlers never run JavaScript, so a ?lang= link can only ever show the
// English preview; a path of its own can show the right words. The app turns
// /es/... back into /...?lang=es on load (router.js).
// Every page follows the same scheme: English at the bare path, Spanish and
// German under /es and /de. One URL per language means each hreflang target is
// a real page whose canonical points at itself, which is what search engines
// need before they show the Spanish page to a Spanish searcher.
const DICTS = { en, es, de };
const langPath = (p, lang = 'en') => (lang === 'en' ? p : `/${lang}${p}`);
const langHref = (p, lang = 'en') => `${SITE}${langPath(p, lang)}`;
const productHref = (key, lang = 'en') => langHref(`/p/${key}`, lang);
const alternates = p => [
  ...LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${langHref(p, l)}" />`),
  `<link rel="alternate" hreflang="x-default" href="${langHref(p)}" />`,
];
const outDir = (p, lang) => path.join(dist, ...langPath(p, lang).split('/').filter(Boolean));
const priceText = p => (p.price == null ? '' : `€${p.price}${p.priceMax != null && p.priceMax !== p.price ? ` – €${p.priceMax}` : ''}`);
const FALLBACK_TAGLINE = {
  en: 'from AFTER OWL, Barcelona. Tested in the wild, trusted in the night.',
  es: 'de AFTER OWL, Barcelona. Probado en la naturaleza, de confianza en la noche.',
  de: 'von AFTER OWL, Barcelona. Draußen getestet, nachts vertraut.',
};
const OG_LOCALE = { en: 'en_GB', es: 'es_ES', de: 'de_DE' };
const SHOP_LINK = {
  en: 'AFTER OWL — the full collection',
  es: 'AFTER OWL — toda la colección',
  de: 'AFTER OWL — die ganze Kollektion',
};

const absolute = url => (!url ? `${SITE}/og-image.jpg` : url.startsWith('http') ? url : `${SITE}${url.startsWith('/') ? '' : '/'}${url}`);

function offerFor(p, lang = 'en') {
  const availability = p.stock === 0
    ? 'https://schema.org/OutOfStock'
    : p.stock == null ? 'https://schema.org/PreOrder' : 'https://schema.org/InStock';
  const base = {
    url: productHref(p.key, lang),
    priceCurrency: 'EUR',
    availability,
    itemCondition: 'https://schema.org/NewCondition',
    seller: { '@type': 'Organization', name: 'AFTER OWL' },
  };
  if (p.price == null) return { '@type': 'Offer', ...base };
  if (p.priceMax != null && p.priceMax !== p.price) {
    return { '@type': 'AggregateOffer', lowPrice: p.price, highPrice: p.priceMax, offerCount: p.variants.length || 1, ...base };
  }
  return { '@type': 'Offer', price: p.price, ...base };
}

function headFor(p, lang = 'en') {
  const category = p.categoryLabel || p.category;
  const title = `${p.name} · AFTER OWL`;
  const description = clamp(p.description, 155)
    || `${p.name} — ${category} ${FALLBACK_TAGLINE[lang]}`;
  const image = absolute(p.image);
  const url = productHref(p.key, lang);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    category,
    description: clamp(p.description, 400) || description,
    image: p.images?.length ? p.images.map(absolute) : [absolute()],
    brand: { '@type': 'Brand', name: 'AFTER OWL' },
    ...(p.materials ? { material: p.materials } : {}),
    ...(p.weight ? { weight: p.weight } : {}),
    offers: offerFor(p, lang),
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'AFTER OWL', item: langHref('/', lang) },
      { '@type': 'ListItem', position: 2, name: category, item: `${langHref('/', lang)}#shop` },
      { '@type': 'ListItem', position: 3, name: p.name, item: url },
    ],
  };

  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates(`/p/${p.key}`),
    `<meta property="og:type" content="product" />`,
    `<meta property="og:locale" content="${OG_LOCALE[lang]}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    ...(p.price != null ? [
      `<meta property="product:price:amount" content="${p.price}" />`,
      `<meta property="product:price:currency" content="EUR" />`,
    ] : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
    `<script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>`,
  ].join('\n    ');
}

/**
 * A crawler-visible summary of the product inside #root. React replaces it on
 * mount, so a visitor never sees it — but a bot that doesn't run JS does.
 */
function bodyFor(p, lang = 'en') {
  const price = p.price == null ? '' : `<p>${priceText(p)}</p>`;
  return [
    '<article class="prerender">',
    `<h1>${esc(p.name)}</h1>`,
    `<p>${esc(p.categoryLabel || p.category)}</p>`,
    price,
    p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" width="600" height="600" />` : '',
    p.description ? `<p>${esc(p.description.replace(/\s+/g, ' ').trim())}</p>` : '',
    `<p><a href="${langPath('/', lang)}">${SHOP_LINK[lang]}</a></p>`,
    '</article>',
  ].filter(Boolean).join('');
}

// Strip the tags the shell already carries so a product page has exactly one of each
const STRIP = /\s*(<title>[\s\S]*?<\/title>|<meta name="description"[^>]*>|<link rel="canonical"[^>]*>|<meta property="og:(?:type|url|title|description|image|image:alt|locale)"[^>]*>|<meta name="twitter:(?:card|title|description|image)"[^>]*>)/g;

let written = 0;
for (const lang of LANGS) {
  for (const p of localizeProducts(products, lang)) {
    const html = shell
      .replace(STRIP, '')
      .replace('<html lang="en">', `<html lang="${lang}">`)
      .replace('</head>', `  ${headFor(p, lang)}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${bodyFor(p, lang)}</div>`);

    const dir = lang === 'en' ? path.join(dist, 'p', p.key) : path.join(dist, lang, 'p', p.key);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, 'index.html'), html);
    written += 1;
  }
}

// ── Guides ──────────────────────────────────────────────────────────────────
// Same treatment: a guide is a page worth sharing, and an unfurler needs to see
// its title and a photo without running the app.
let guidesWritten = 0;
for (const lang of LANGS) {
  const localized = localizeProducts(products, lang);
  for (const guide of GUIDES) {
    const items = guideItems(guide, localized);
    if (!items.length) continue;

    const gTitle = pick(guide.title, lang);
    const intro = pick(guide.intro, lang);
    const title = `${gTitle} · AFTER OWL`;
    const description = clamp(intro, 155);
    const gPath = `/guide/${guide.key}`;
    const url = langHref(gPath, lang);
    const image = absolute(items.find(p => p.image)?.image);

    const head = [
      `<title>${esc(title)}</title>`,
      `<meta name="description" content="${esc(description)}" />`,
      `<link rel="canonical" href="${url}" />`,
      ...alternates(gPath),
      `<meta property="og:type" content="article" />`,
      `<meta property="og:locale" content="${OG_LOCALE[lang]}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:title" content="${esc(title)}" />`,
      `<meta property="og:description" content="${esc(description)}" />`,
      `<meta property="og:image" content="${image}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${esc(title)}" />`,
      `<meta name="twitter:description" content="${esc(description)}" />`,
      `<meta name="twitter:image" content="${image}" />`,
      `<script type="application/ld+json">${JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: gTitle,
        description: intro,
        itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: productHref(p.key, lang), name: p.name })),
      })}</script>`,
    ].join('\n    ');

    const byKey = new Map(localized.map(p => [p.key, p]));
    const body = [
      '<article class="prerender">',
      `<h1>${esc(gTitle)}</h1>`,
      `<p>${esc(intro)}</p>`,
      ...guide.sections.map(section => {
        const list = section.keys.map(k => byKey.get(k)).filter(Boolean);
        if (!list.length) return '';
        return [
          `<h2>${esc(pick(section.title, lang))}</h2>`,
          `<p>${esc(pick(section.note, lang))}</p>`,
          '<ul>',
          ...list.map(p => `<li><a href="${langPath(`/p/${p.key}`, lang)}">${esc(p.name)}</a>${p.price != null ? ` — ${priceText(p)}` : ''}</li>`),
          '</ul>',
        ].join('');
      }),
      `<p><a href="${langPath('/', lang)}">${SHOP_LINK[lang]}</a></p>`,
      '</article>',
    ].filter(Boolean).join('');

    const html = shell
      .replace(STRIP, '')
      .replace('<html lang="en">', `<html lang="${lang}">`)
      .replace('</head>', `  ${head}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${body}</div>`);

    const dir = outDir(gPath, lang);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, 'index.html'), html);
    if (lang === 'en') guidesWritten += 1;
  }
}

console.log(`prerender: ${written} product pages and ${guidesWritten} guides (EN/ES/DE) written to dist/`);

// ── Legal pages ─────────────────────────────────────────────────────────────
// Static, rarely read, but they have to exist as real URLs: a deep link to the
// privacy policy should not bounce through the 404 shim. Written only once the
// operator is named in config.js, so half-finished pages never ship.
let legalWritten = 0;
if (legalEnabled()) {
  for (const lang of LANGS) {
    for (const doc of LEGAL_DOCS) {
      const title = `${pick(doc.title, lang)} · AFTER OWL`;
      const description = clamp(pick(doc.intro, lang), 155);
      const lPath = `/legal/${doc.key}`;
      const url = langHref(lPath, lang);

      const head = [
        `<title>${esc(title)}</title>`,
        `<meta name="description" content="${esc(description)}" />`,
        `<link rel="canonical" href="${url}" />`,
        ...alternates(lPath),
        `<meta property="og:type" content="article" />`,
        `<meta property="og:locale" content="${OG_LOCALE[lang]}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:title" content="${esc(title)}" />`,
        `<meta property="og:description" content="${esc(description)}" />`,
      ].join('\n    ');

      const body = [
        '<article class="prerender">',
        `<h1>${esc(pick(doc.title, lang))}</h1>`,
        `<p>${esc(pick(doc.intro, lang))}</p>`,
        ...doc.sections.map(sec => [
          `<h2>${esc(pick(sec.h, lang))}</h2>`,
          ...(pick(sec.body, lang)() || []).map(line => `<p>${esc(line)}</p>`),
        ].join('')),
        `<p><a href="${langPath('/', lang)}">${SHOP_LINK[lang]}</a></p>`,
        '</article>',
      ].join('');

      const html = shell
        .replace(STRIP, '')
        .replace('<html lang="en">', `<html lang="${lang}">`)
        .replace('</head>', `  ${head}\n  </head>`)
        .replace('<div id="root"></div>', `<div id="root">${body}</div>`);

      const dir = outDir(lPath, lang);
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, 'index.html'), html);
      if (lang === 'en') legalWritten += 1;
    }
  }
}
if (legalWritten) console.log(`prerender: ${legalWritten} legal pages (EN/ES/DE) written to dist/`);

// ── Homepage, per language ──────────────────────────────────────────────────
// The homepage is the page AI assistants and search engines read first, and it
// used to be an empty <div id="root">: crawlers that don't run JavaScript
// (GPTBot, ClaudeBot, PerplexityBot and most link previews) saw no products,
// no prices and no facts at all. Now /, /es/ and /de/ each carry the shop in
// plain HTML: what AFTER OWL is, every category with its pieces and prices, the
// guides and the FAQ. Same words the app shows; React replaces it on mount.
const t = (lang, sect, key) => DICTS[lang][sect]?.[key] ?? en[sect]?.[key];

function homeFor(lang) {
  const localized = localizeProducts(products, lang);
  const dict = DICTS[lang];
  const title = dict.meta?.title || en.meta.title;
  const description = dict.meta?.description || en.meta.description;
  const url = langHref('/', lang);
  const faq = (dict.faq?.items?.length ? dict.faq.items : en.faq.items);
  const cats = sortCategories([...new Set(localized.map(p => p.category))]);

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'AFTER OWL',
    numberOfItems: localized.length,
    itemListElement: localized.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: productHref(p.key, lang), name: p.name })),
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates('/'),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${OG_LOCALE[lang]}" />`,
    ...LANGS.filter(l => l !== lang).map(l => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />`),
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${SITE}/og-image.jpg" />`,
    `<meta property="og:image:alt" content="AFTER OWL, gear up, owl style" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${SITE}/og-image.jpg" />`,
    `<script type="application/ld+json">${JSON.stringify(itemList)}</script>`,
    `<script type="application/ld+json">${JSON.stringify(faqLd)}</script>`,
  ].join('\n    ');

  const guideLinks = GUIDES.filter(g => guideItems(g, localized).length)
    .map(g => `<li><a href="${langPath(`/guide/${g.key}`, lang)}">${esc(pick(g.title, lang))}</a></li>`);

  const body = [
    '<main class="prerender">',
    `<h1>AFTER OWL · ${esc(t(lang, 'hero', 'titleA'))} ${esc(t(lang, 'hero', 'titleB'))}</h1>`,
    `<p>${esc(t(lang, 'hero', 'sub'))}</p>`,
    `<p>${esc(t(lang, 'product', 'shipping'))} ${esc(t(lang, 'product', 'returns'))}</p>`,
    ...cats.map(cat => {
      const list = localized.filter(p => p.category === cat);
      const intro = pick(CATEGORY_INTROS[cat], lang);
      return [
        `<section><h2>${esc(categoryLabel(cat, lang))}</h2>`,
        intro ? `<p>${esc(intro)}</p>` : '',
        '<ul>',
        ...list.map(p => `<li><a href="${langPath(`/p/${p.key}`, lang)}">${esc(p.name)}</a>${p.price != null ? ` — ${priceText(p)}` : ''}</li>`),
        '</ul></section>',
      ].join('');
    }),
    guideLinks.length ? `<section><h2>${esc(t(lang, 'guides', 'title') || 'Guides')}</h2><ul>${guideLinks.join('')}</ul></section>` : '',
    `<section><h2>${esc(t(lang, 'faq', 'title'))}</h2>`,
    ...faq.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`),
    '</section>',
    `<p><a href="https://www.instagram.com/${INSTAGRAM_HANDLE}/">Instagram @${INSTAGRAM_HANDLE}</a>${WHATSAPP_NUMBER ? ` · <a href="https://wa.me/${WHATSAPP_NUMBER}">WhatsApp</a>` : ''}</p>`,
    '</main>',
  ].filter(Boolean).join('');

  return shell
    .replace(STRIP, '')
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('</head>', `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

for (const lang of LANGS) {
  const dir = outDir('/', lang);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, 'index.html'), homeFor(lang));
}
console.log('prerender: homepage written for EN/ES/DE');

// ── llms.txt ────────────────────────────────────────────────────────────────
// A plain-text map of the shop at /llms.txt (llmstxt.org): what AFTER OWL is,
// how ordering works, and every piece with its link and price. Built from the
// same snapshot as the pages, so it is never more than a day behind.
{
  const lines = [
    '# AFTER OWL',
    '',
    `> ${en.meta.description}`,
    '',
    '- Based in Barcelona, Spain. Prices in EUR.',
    `- ${en.product.shipping}`,
    `- ${en.product.returns}`,
    '- Ordering: add pieces to the bag on afterowl.shop and send it as one WhatsApp message, or DM on Instagram. Availability, total and shipping are confirmed in the chat; nothing is charged on the site.',
    '- AFTER OWL no longer sells on Etsy; afterowl.shop is the place to order.',
    '- The site is in English, Spanish (/es/) and German (/de/). Stock and prices change daily; the product page is the source of truth.',
    '',
    '## Guides',
    '',
    ...GUIDES.filter(g => guideItems(g, products).length)
      .map(g => `- [${pick(g.title, 'en')}](${SITE}/guide/${g.key}): ${clamp(pick(g.intro, 'en'), 160)}`),
    '',
    ...sortCategories([...new Set(products.map(p => p.category))]).flatMap(cat => [
      `## ${cat}`,
      '',
      ...products.filter(p => p.category === cat).map(p => {
        const bits = [priceText(p), p.stock === 0 ? 'sold out' : '', clamp(p.description?.replace(/\s+/g, ' ').trim(), 160)].filter(Boolean);
        return `- [${p.name}](${SITE}/p/${p.key})${bits.length ? `: ${bits.join(' · ')}` : ''}`;
      }),
      '',
    ]),
    '## Contact',
    '',
    `- Instagram: https://www.instagram.com/${INSTAGRAM_HANDLE}/`,
    ...(WHATSAPP_NUMBER ? [`- WhatsApp: https://wa.me/${WHATSAPP_NUMBER}`] : []),
    `- Sitemap: ${SITE}/sitemap.xml`,
    '',
  ];
  await fs.writeFile(path.join(dist, 'llms.txt'), lines.join('\n'));
  console.log(`prerender: llms.txt written (${products.length} products)`);
}
