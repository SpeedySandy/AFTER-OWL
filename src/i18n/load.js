// Spanish and German are loaded on demand, so English visitors (most of the
// traffic) don't download ~130 kB of words they never see. A language is
// fetched once: before the first render when it's the visitor's language
// (main.jsx), or when they pick it in the switcher.

import en from './en.js';
import { registerProductCopy } from '../data/catalog-i18n.js';

/** Loaded interface dictionaries. English is always there: it's the fallback. */
export const LOCALES = { en };

const loaders = {
  es: () => import('./es.js'),
  de: () => import('./de.js'),
};

let productCopy = null;
const pending = {};

export function isLoaded(lang) {
  return lang === 'en' || (Boolean(LOCALES[lang]) && Boolean(productCopy));
}

export function loadLanguage(lang) {
  if (isLoaded(lang) || !loaders[lang]) return Promise.resolve();
  if (!pending[lang]) {
    pending[lang] = Promise.all([
      loaders[lang](),
      productCopy ? null : import('../data/product-copy.js'),
    ]).then(([dict, copy]) => {
      LOCALES[lang] = dict.default;
      if (copy) {
        productCopy = copy.default;
        registerProductCopy(productCopy);
      }
    }).catch(err => {
      // Offline or a stale deploy: stay in English rather than break the page.
      delete pending[lang];
      console.warn(`[i18n] could not load ${lang}`, err);
    });
  }
  return pending[lang];
}
