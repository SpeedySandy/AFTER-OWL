# AFTER OWL — showroom

The AFTER OWL shop front: [afterowl.shop](https://afterowl.shop). A static React
site on GitHub Pages that reads live stock from the inventory Google Sheet, with
no backend, no database and no accounts.

```bash
npm install
npm run dev        # local dev server
npm run build      # production build + static product pages
npm run sync       # pull inventory + Drive photos, refresh the sitemap
npm run sitemap    # sitemap only, from the committed snapshot (no network)
npm run report     # what's missing: photos, descriptions, materials, sizes, weights
```

## How the data flows

| Source | What it drives |
| --- | --- |
| Inventory Google Sheet (live, in the browser) | price, stock, availability, what exists at all |
| `src/data/catalog.json` | display names, descriptions, variants, curated photos |
| `src/data/sheet-snapshot.json` | instant first paint + fallback if the sheet can't load |
| Drive "Product Images" folder | photos for products without curated ones |

`npm run sync` runs nightly in GitHub Actions and before every deploy: it
refreshes the snapshot, downloads and re-encodes photos to WebP, and regenerates
`public/sitemap.xml`. Stock and prices don't need a deploy — the browser reads
the sheet directly.

## Editing things without touching code

| File | What it controls |
| --- | --- |
| `src/data/events.json` | pop-ups and markets, on the site and in the hero banner. Past dates move themselves. |
| `src/data/social.json` | the "Out in the wild" Instagram strip. Empty = section hidden. |
| `src/data/reviews.json` | buyer reviews. **Copy real buyer reviews verbatim** (the current three came from earlier buyers) — empty = section hidden. |
| `src/config.js` → `NEW_PRODUCT_KEYS` | which products show a "New in" badge. Nothing expires on its own. |
| `src/config.js` → `LOW_STOCK_THRESHOLD` | when "Only N left" appears. Reads real stock; never invents a number. |
| `src/config.js` → `FORMSPREE_FORM_ID` | turns on the newsletter and back-in-stock forms. Empty = both hidden. |
| `src/i18n/en.js` / `es.js` / `de.js` | interface words — buttons, labels, errors. Missing keys fall back to English. |
| `src/data/product-copy.js` | Spanish and German product names and descriptions. Add a new product here after adding it to `catalog.json`. Loaded only for ES/DE visitors. |
| `src/data/catalog-i18n.js` | shared ES/DE words: materials, sizes, sheet options, category labels. |
| `src/data/content.js` | editorial copy: the intro under each category and collection, and the care notes. EN/ES/DE in one place. |
| `src/data/guides.js` | the guide pages. A guide is a title, an intro and sections of product keys — anything that leaves the sheet vanishes from the guide on its own. |
| `src/data/synonyms.js` | multilingual search terms, so "espejo" and "Spiegel" find the mirrors. |

### Turning on email capture

The signup forms post to [Formspree](https://formspree.io) (free tier, no card).
Create a form, copy its ID into `FORMSPREE_FORM_ID` in `src/config.js`, push.
Until then, nothing renders — no form on the site quietly drops addresses. One
form handles both lists; the payload's `list` field says which (`newsletter` or
`restock`) and, for restock, which product.

## Filling the gaps

`npm run report` prints every product missing a photo, description, materials,
size or weight, in-stock ones first, and writes `content-gaps.json` — stubs you
fill in and merge into `catalog.json`.

Nothing generates those values automatically, on purpose. Dimensions and
materials are facts a buyer decides on, and they go into the Product structured
data search engines read; a plausible guess there is a wrong number in front of a
customer. Marketing copy is generated; measurements are measured.

## Ordering

There is no checkout and there isn't meant to be one. The **owl bag** collects
pieces with variants and quantities, and turns them into a single ready-written
WhatsApp message. Everything stays in the visitor's browser until they press
send. WhatsApp and Instagram DMs are the only ordering channels; the old "Etsy Shop Online" sheet column is not read. There is no Etsy shop any more: don't link to it or plan around it.

## Getting found: product feeds

Every build also writes product feeds that the Google Shopping tab, Instagram
and Facebook shops/product tags, and Pinterest all read (RSS 2.0 with `g:`
fields, one per language):

| Feed | Links to |
| --- | --- |
| `https://afterowl.shop/feeds/products.xml` | `/p/<key>` (English) |
| `https://afterowl.shop/feeds/products-es.xml` | `/es/p/<key>` |
| `https://afterowl.shop/feeds/products-de.xml` | `/de/p/<key>` |

Add a feed URL once as a *scheduled fetch* in Google Merchant Center, Meta
Commerce Manager or Pinterest; the nightly deploy keeps it current. Price and
stock come from the sheet snapshot. Variants become one item each, grouped by
product. Feed photos are JPEG copies (Meta takes no WebP) in `/feeds/img/`.
`npm run feed` prints what was left out and why (no photo of at least 500 px).

Google and Meta ban anything that reads as drug paraphernalia in shopping
listings, and one rejected item can freeze the whole account. So
`FEED_EXCLUDE_CATEGORIES` and `FEED_EXCLUDE_KEYS` in `src/config.js` keep a
conservative set of pieces on the website but off every feed.

## Which link brought the order?

Orders arrive in WhatsApp, so the site tags the message instead of tracking
anyone. Put `?ref=` on every link you post:

```
afterowl.shop/?ref=ig-bio         Instagram bio
afterowl.shop/?ref=ig-story       a story link sticker
afterowl.shop/p/fire-leash?ref=flyer   a QR code on a flyer
```

The first page of a visit remembers the tag for that tab only (no cookie, gone
when the tab closes) and every ready-written WhatsApp message ends with
`(via ig-bio)`. Without a tag, Instagram, Google, Facebook and a few others
are recognised from the referrer. Cloudflare Web Analytics already counts the
visits per referrer; the tag ties a visit to an actual order. See
`src/lib/source.js`.

## URLs and SEO

Every product has a real URL: `/p/<product-key>`.

- `scripts/prerender.mjs` runs after the Vite build and writes a static
  `dist/p/<key>/index.html` for each product, with its own title, description,
  Open Graph image and Product JSON-LD. That's what WhatsApp, Instagram and
  Facebook read when a link is shared — they never run JavaScript.
- `public/404.html` bounces any other deep link back into the app, so client
  routing still works on GitHub Pages.
- Old `?p=<key>` links are upgraded to the new path automatically.

## Languages

English, Spanish and German, switchable in the header and the footer. The choice
is remembered per device and carried in `?lang=`. Product names and descriptions
are translated in `src/data/product-copy.js` (materials and variant labels in
`src/data/catalog-i18n.js`), keyed by product key; a product with no entry there shows its English copy from
`catalog.json`. WhatsApp order messages always use the English catalog name so they
match the sheet. Sizes, weights, category labels and variant options (from the
sheet) are translated for display there too; the English values stay the internal
keys, so the bag, stock matching and order messages are unaffected.

Every product page is prerendered three times: `/p/<key>`, `/es/p/<key>` and
`/de/p/<key>`, so a shared link unfurls in the language it was shared from. The
app turns `/es/p/<key>` into `/p/<key>?lang=es` on load.

## Deploying

Push to `main`. The "Sync & deploy" workflow syncs data, builds, prerenders and
publishes `dist` to the `gh-pages` branch. Pushing needs a GitHub token or the
repo added to the session's sources — the session proxy blocks credentials
otherwise.

## Custom domain

The site is served at **afterowl.shop** via a `CNAME` file in `public/` (Vite
copies it into `dist/` on every build, so it survives each deploy — the
`gh-pages` branch is force-published on every run by the "Sync & deploy"
workflow and would otherwise lose it). DNS is proxied through Cloudflare in
front of GitHub Pages; `www.afterowl.shop` redirects to the apex.

`vite.config.js` sets `base: '/'` since the site now lives at the domain root
rather than a `github.io/AFTER-OWL/` subpath — don't reintroduce a subpath
base or asset URLs will 404 and the page will render blank.