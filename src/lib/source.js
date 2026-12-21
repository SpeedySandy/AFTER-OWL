// Where did this visitor come from? A privacy-friendly answer, no analytics.
//
// Orders happen in WhatsApp, so there is no dashboard that says whether a sale
// came from the Instagram bio, a flyer QR code or Google. Instead, the first
// page of a visit remembers a short channel tag for that visit only
// (sessionStorage, gone when the tab closes) and it is printed at the end of the
// ready-written WhatsApp message as "(via instagram)". The visitor sees it and
// can delete it before pressing send; nothing is sent anywhere by this file.
//
// Tagged links win over the referrer:
//   afterowl.shop/?ref=ig-bio      afterowl.shop/?utm_source=flyer
// Without a tag, a few well-known referrers are recognised (instagram, google…).

const KEY = 'ao_src';
const PARAMS = ['ref', 'utm_source', 'src'];

// Hostname fragment → channel tag
const REFERRERS = [
  ['instagram', 'instagram'],
  ['facebook', 'facebook'],
  ['fb.', 'facebook'],
  ['whatsapp', 'whatsapp'],
  ['wa.me', 'whatsapp'],
  ['etsy', 'etsy'],
  ['google', 'google'],
  ['bing', 'bing'],
  ['duckduckgo', 'duckduckgo'],
  ['ecosia', 'ecosia'],
  ['pinterest', 'pinterest'],
  ['tiktok', 'tiktok'],
  ['soundcloud', 'soundcloud'],
  ['linktr.ee', 'linktree'],
  ['t.co', 'x'],
];

/** Lowercase, safe characters only, short. Empty string if nothing usable. */
export function cleanTag(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 30);
}

/** Channel tag from a URL query string and a referrer, or '' if none. */
export function detectSource(search = '', referrer = '', ownHost = '') {
  const params = new URLSearchParams(search);
  for (const name of PARAMS) {
    const tag = cleanTag(params.get(name));
    if (tag) return tag;
  }
  if (!referrer) return '';
  let host = '';
  try { host = new URL(referrer).hostname.toLowerCase(); } catch { return ''; }
  if (!host || (ownHost && host.replace(/^www\./, '') === ownHost.replace(/^www\./, ''))) return '';
  const hit = REFERRERS.find(([fragment]) =>
    // "t.co", "wa.me", "linktr.ee" are whole domains; the rest match anywhere ("l.instagram.com")
    /\.[a-z]+$/.test(fragment) ? host === fragment || host.endsWith(`.${fragment}`) : host.includes(fragment));
  return hit ? hit[1] : '';
}

function storage() {
  try { return typeof window !== 'undefined' ? window.sessionStorage : null; } catch { return null; }
}

/** Call once on page load, before the URL is rewritten. First touch of the visit wins. */
export function captureSource(loc = typeof window !== 'undefined' ? window.location : null) {
  const store = storage();
  if (!store || !loc) return;
  try {
    if (store.getItem(KEY)) return;
    const tag = detectSource(loc.search, document.referrer, loc.hostname);
    if (tag) store.setItem(KEY, tag);
  } catch { /* storage blocked: no tag, nothing breaks */ }
}

export function getSource() {
  try { return storage()?.getItem(KEY) || ''; } catch { return ''; }
}

/** Appends "(via <tag>)" to a chat message when the visit has a tag. */
export function withSource(text, tag = getSource()) {
  if (!tag || !text) return text;
  return `${text}\n\n(via ${tag})`;
}
