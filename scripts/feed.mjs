#!/usr/bin/env node
// AFTER OWL — product feeds for Google Shopping, Instagram/Facebook and Pinterest
//
// The site has every product on a real URL, but the places people actually
// browse for things — the Google Shopping tab, Instagram product tags,
// Pinterest — only list products they get from a feed. This writes one, in the
// RSS 2.0 + "g:" format that Google Merchant Center, Meta Commerce Manager and
// Pinterest all read, once per language:
//
//   dist/feeds/products.xml      English  → links to /p/<key>
//   dist/feeds/products-es.xml   Spanish  → links to /es/p/<key>
//   dist/feeds/products-de.xml   German   → links to /de/p/<key>
//
// Runs after the Vite build (npm run build), so the nightly "Sync & deploy"
// refreshes it from the fresh sheet snapshot. Register the URL once in each
// platform as a scheduled feed and it stays current by itself.
//
// Rules, so nothing in front of a buyer is invented:
//   • price and stock come from the sheet snapshot, like the site itself;
//   • a product with variants becomes one item per variant (item_group_id ties
//     them together), each with its own price and stock;
//   • no image ≥ 500 px or no price → left out and listed in the build log;
//   • Meta only takes JPEG/PNG, so feed images are JPEG copies of the site's
//     WebP photos, written to dist/feeds/img/.
//   • Hidden rows never reach buildProducts(), so they never reach the feed.
//   • Categories and keys in FEED_EXCLUDE_* (src/config.js) stay on the site
//     but out of the feeds: shopping platforms ban anything that reads as drug
//     paraphernalia, and one bad item can suspend the whole account.

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { buildProducts } from '../src/lib/products.js';
import { localizeProducts } from '../src/data/catalog-i18n.js';
import { FEED_EXCLUDE_CATEGORIES, FEED_EXCLUDE_KEYS } from '../src/config.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const outDir = path.join(dist, 'feeds');
const imgOut = path.join(outDir, 'img');
const SITE = 'https://afterowl.shop';
const BRAND = 'AFTER OWL';
const MIN_SIDE = 500; // Google and Meta both reject smaller images
const MAX_SIDE = 1500;
const MAX_EXTRA_IMAGES = 5;

const FEEDS = [
  { lang: 'en', file: 'products.xml', title: 'AFTER OWL — products' },
  { lang: 'es', file: 'products-es.xml', title: 'AFTER OWL — productos' },
  { lang: 'de', file: 'products-de.xml', title: 'AFTER OWL — Produkte' },
];

const FALLBACK_DESCRIPTION = {
  en: 'from AFTER OWL, Barcelona. Festival, rave and van-life gear, tested in the wild, trusted in the night.',
  es: 'de AFTER OWL, Barcelona. Accesorios para festivales, raves y vida en furgo: probados en la naturaleza, de confianza en la noche.',
  de: 'von AFTER OWL, Barcelona. Ausrüstung für Festival, Rave und Vanlife: draußen getestet, nachts vertraut.',
};

const readJSON = async f => JSON.parse(await fs.readFile(f, 'utf8'));
const xml = s => String(s ?? '')
  .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const oneLine = s => String(s || '').replace(/\s+/g, ' ').trim();
const slug = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const money = n => `${Number(n).toFixed(2)} EUR`;

const [rows, catalog, manifest] = await Promise.all([
  readJSON(path.join(root, 'src/data/sheet-snapshot.json')),
  readJSON(path.join(root, 'src/data/catalog.json')),
  readJSON(path.join(root, 'src/data/image-manifest.json')),
]);
const excludedCats = new Set(FEED_EXCLUDE_CATEGORIES);
const excludedKeys = new Set(FEED_EXCLUDE_KEYS);
const allProducts = buildProducts(rows, catalog, manifest, '/');
const products = allProducts.filter(p => !excludedCats.has(p.category) && !excludedKeys.has(p.key));

await fs.mkdir(imgOut, { recursive: true });

// ── Images: site WebP → feed JPEG, only if big enough ───────────────────────
const imageCache = new Map();
async function feedImage(src) {
  if (!src) return null;
  if (imageCache.has(src)) return imageCache.get(src);
  let result = null;
  if (/^https?:/.test(src)) {
    result = /\.(jpe?g|png)(\?|$)/i.test(src) ? src : null; // can't check remote sizes; JPEG/PNG only
  } else {
    const local = path.join(root, 'public', src.replace(/^\//, ''));
    try {
      const meta = await sharp(local).metadata();
      if (Math.min(meta.width, meta.height) >= MIN_SIDE) {
        const name = `${path.basename(local).replace(/\.[^.]+$/, '')}.jpg`;
        await sharp(local)
          .rotate()
          .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true })
          .flatten({ background: '#ffffff' })
          .jpeg({ quality: 85, mozjpeg: true })
          .toFile(path.join(imgOut, name));
        result = `${SITE}/feeds/img/${name}`;
      }
    } catch { result = null; }
  }
  imageCache.set(src, result);
  return result;
}

async function usableImages(srcs) {
  const out = [];
  for (const src of srcs) {
    const url = await feedImage(src);
    if (url && !out.includes(url)) out.push(url);
    if (out.length >= 1 + MAX_EXTRA_IMAGES) break;
  }
  return out;
}

// ── Items ───────────────────────────────────────────────────────────────────
const productLink = (key, lang) => `${SITE}${lang === 'en' ? '' : `/${lang}`}/p/${key}`;
const availability = stock => (stock === 0 ? 'out_of_stock' : 'in_stock');

async function itemsFor(p, lang) {
  const description = oneLine(p.description) || `${p.name} ${FALLBACK_DESCRIPTION[lang]}`;
  const productType = oneLine(p.categoryLabel || p.category);
  const shared = {
    description: description.slice(0, 5000),
    link: productLink(p.key, lang),
    brand: BRAND,
    condition: 'new',
    identifier_exists: 'no',
    product_type: productType,
    ...(p.materials ? { material: oneLine(p.materials).slice(0, 200) } : {}),
    custom_label_0: p.handmade ? 'handmade' : 'curated',
  };
  const baseImages = await usableImages(p.images?.length ? p.images : [p.image]);

  if (!p.variants.length) {
    if (p.price == null || !baseImages.length) return { items: [], skipped: p.price == null ? 'no price' : 'no image ≥500px' };
    return {
      items: [{
        id: p.key,
        title: p.name,
        ...shared,
        image_link: baseImages[0],
        additional_image_link: baseImages.slice(1),
        availability: availability(p.stock),
        price: money(p.price),
      }],
    };
  }

  const items = [];
  let skipped = null;
  for (const v of p.variants) {
    const label = oneLine(v.label || v.name);
    const images = v.image ? await usableImages([v.image, ...baseImages]) : baseImages;
    const price = v.price ?? p.price;
    if (price == null || !images.length) { skipped = price == null ? 'no price' : 'no image ≥500px'; continue; }
    items.push({
      id: `${p.key}--${slug(v.name)}`.slice(0, 50),
      item_group_id: p.key,
      title: `${p.name} – ${label}`,
      ...shared,
      image_link: images[0],
      additional_image_link: images.slice(1),
      availability: availability(v.stock ?? p.stock),
      price: money(price),
    });
  }
  return { items, skipped: items.length ? null : skipped };
}

function itemXml(item) {
  const lines = Object.entries(item).flatMap(([field, value]) => {
    if (value == null || value === '') return [];
    if (field === 'title') return [`<g:title>${xml(String(value).slice(0, 150))}</g:title>`];
    if (Array.isArray(value)) return value.map(v => `<g:${field}>${xml(v)}</g:${field}>`);
    return [`<g:${field}>${xml(value)}</g:${field}>`];
  });
  return `    <item>\n      ${lines.join('\n      ')}\n    </item>`;
}

const report = [];
for (const feed of FEEDS) {
  const items = [];
  for (const p of localizeProducts(products, feed.lang)) {
    const { items: its, skipped } = await itemsFor(p, feed.lang);
    items.push(...its);
    if (skipped && feed.lang === 'en') report.push(`${p.key}: ${skipped}`);
  }
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">',
    '  <channel>',
    `    <title>${xml(feed.title)}</title>`,
    `    <link>${SITE}/</link>`,
    `    <description>${xml(FALLBACK_DESCRIPTION[feed.lang])}</description>`,
    ...items.map(itemXml),
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
  await fs.writeFile(path.join(outDir, feed.file), body);
  console.log(`feed: ${items.length} items → dist/feeds/${feed.file}`);
}
console.log(`feed: ${products.length} of ${allProducts.length} products eligible (${allProducts.length - products.length} kept off feeds by FEED_EXCLUDE_*)`);
console.log(`feed: ${imageCache.size} images checked, ${[...imageCache.values()].filter(Boolean).length} usable`);
if (report.length) console.log(`feed: left out (fix these to list them):\n  ${report.join('\n  ')}`);
