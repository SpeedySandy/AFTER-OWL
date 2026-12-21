#!/usr/bin/env node
// Writes public/sitemap.xml from the current product list.
//
// Every product has a real URL now (/p/<key>), so every product belongs in the
// sitemap with its language alternates. Called at the end of `npm run sync`,
// which runs nightly — so a piece added to the sheet is submitted to search
// engines within a day instead of never.
//
// Standalone use (no network, reads the committed snapshot):  node scripts/sitemap.mjs

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildProducts } from '../src/lib/products.js';
import { GUIDES, guideItems } from '../src/data/guides.js';
import { LEGAL_DOCS, legalEnabled } from '../src/data/legal.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SITE = 'https://afterowl.shop';
const LANGS = ['en', 'es', 'de'];

// Products have a static page per language (/es/p/<key>, /de/p/<key>); other
// pages switch language with ?lang=.
function altHref(loc, lang) {
  if (lang === 'en') return loc;
  const product = loc.match(/^(https?:\/\/[^/]+)\/p\/(.+)$/);
  return product ? `${product[1]}/${lang}/p/${product[2]}` : `${loc}?lang=${lang}`;
}

function urlEntry(loc, { priority, changefreq, lastmod }) {
  const alternates = LANGS.map(
    l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${altHref(loc, l)}"/>`
  );
  return [
    '  <url>',
    `    <loc>${loc}</loc>`,
    ...alternates,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${loc}"/>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n');
}

export async function writeSitemap(products) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const inStock = products.filter(p => p.stock !== 0);
  const soldOut = products.filter(p => p.stock === 0);

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    urlEntry(`${SITE}/`, { priority: '1.0', changefreq: 'weekly', lastmod }),
    ...GUIDES.filter(g => guideItems(g, products).length).map(g =>
      urlEntry(`${SITE}/guide/${g.key}`, { priority: '0.7', changefreq: 'monthly', lastmod })
    ),
    ...(legalEnabled()
      ? LEGAL_DOCS.map(d => urlEntry(`${SITE}/legal/${d.key}`, { priority: '0.3', changefreq: 'yearly', lastmod }))
      : []),
    ...inStock.map(p => urlEntry(`${SITE}/p/${p.key}`, { priority: '0.8', changefreq: 'weekly', lastmod })),
    ...soldOut.map(p => urlEntry(`${SITE}/p/${p.key}`, { priority: '0.4', changefreq: 'monthly', lastmod })),
    '</urlset>',
    '',
  ].join('\n');

  await fs.writeFile(path.join(root, 'public/sitemap.xml'), xml);
  const guides = GUIDES.filter(g => guideItems(g, products).length).length;
  const legal = legalEnabled() ? LEGAL_DOCS.length : 0;
  console.log(`sitemap: ${products.length + guides + legal + 1} urls (${products.length} products, ${guides} guides, ${legal} legal)`);
  return xml;
}

// Run directly → build the list from the committed snapshot.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const read = async f => JSON.parse(await fs.readFile(path.join(root, f), 'utf8'));
  const [rows, catalog, manifest] = await Promise.all([
    read('src/data/sheet-snapshot.json'),
    read('src/data/catalog.json'),
    read('src/data/image-manifest.json'),
  ]);
  await writeSitemap(buildProducts(rows, catalog, manifest, '/'));
}
