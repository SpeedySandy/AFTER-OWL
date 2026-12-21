import { useEffect, useRef } from 'react';
import { SORT_OPTIONS } from '../lib/products.js';
import { useI18n } from '../i18n/index.jsx';
import { categoryLabel } from '../data/catalog-i18n.js';
import Icon from './Icon.jsx';

export default function ShopToolbar({
  search, onSearch, categories, category, onCategory,
  collections, collectionKey, onCollection, sort, onSort,
  savedOnly, onToggleSavedOnly, savedCount = 0,
  inStockOnly, onToggleInStock, resultCount, onClear, filtered, onSurprise,
}) {
  const { t, lang } = useI18n();
  const searchRef = useRef(null);

  // Press "/" anywhere (outside a text field) to jump into the search box.
  useEffect(() => {
    const onKey = e => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = document.activeElement;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      if (document.querySelector('.modal, .drawer')) return;
      e.preventDefault();
      searchRef.current?.focus();
      searchRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="toolbar">
      <div className="toolbar-row">
        <label className="search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input
            ref={searchRef}
            type="search"
            placeholder={t('toolbar.search')}
            value={search}
            onChange={e => onSearch(e.target.value)}
            aria-label={t('toolbar.searchLabel')}
            aria-keyshortcuts="/"
          />
          <kbd className="search-kbd" aria-hidden="true">/</kbd>
        </label>

        <label className="sort">
          <span className="sort-label">{t('toolbar.sort')}</span>
          <select value={sort} onChange={e => onSort(e.target.value)} aria-label={t('toolbar.sortLabel')}>
            {SORT_OPTIONS.map(key => <option key={key} value={key}>{t(`sort.${key}`)}</option>)}
          </select>
        </label>

        <button
          className={`chip chip-toggle ${inStockOnly ? 'is-active' : ''}`}
          aria-pressed={inStockOnly}
          onClick={onToggleInStock}
        >
          <span className="dot-in" aria-hidden="true" />
          {t('toolbar.inStock')}
        </button>

        {onSurprise && (
          <button className="chip" onClick={onSurprise}>
            <svg className="dice" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="9" cy="9" r="1.2" /><circle cx="15" cy="15" r="1.2" /><circle cx="15" cy="9" r="1.2" /><circle cx="9" cy="15" r="1.2" /></svg> {t('toolbar.surprise')}
          </button>
        )}

        {savedCount > 0 && (
          <button
            className={`chip chip-saved ${savedOnly ? 'is-active' : ''}`}
            aria-pressed={savedOnly}
            onClick={onToggleSavedOnly}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-10-9.2C.6 8 2 4.5 5.4 4c2-.3 3.8.6 5 2.2A5.6 5.6 0 0 1 15.6 4c3.4.5 4.8 4 3.4 7.3-2.5 4.6-10 9.2-10 9.2Z" /></svg>
            {t('toolbar.saved')} <span className="chip-count">{savedCount}</span>
          </button>
        )}

        <p className="result-count" aria-live="polite">
          {resultCount} {t(resultCount === 1 ? 'toolbar.item' : 'toolbar.items')}
        </p>

        {filtered && (
          <button className="toolbar-clear" onClick={onClear}>{t('toolbar.clear')}</button>
        )}
      </div>

      <div className="chips" aria-label={t('toolbar.filterLabel')}>
        <button
          className={`chip ${!collectionKey && category === 'All' ? 'is-active' : ''}`}
          aria-pressed={!collectionKey && category === 'All'}
          onClick={() => onCategory('All')}
        >
          {t('toolbar.all')}<span className="chip-count">{categories[0]?.count}</span>
        </button>

        {collections.map(c => (
          <button
            key={c.key}
            className={`chip chip-collection ${collectionKey === c.key ? 'is-active' : ''}`}
            aria-pressed={collectionKey === c.key}
            onClick={() => (collectionKey === c.key ? onCategory('All') : onCollection(c.key))}
          >
            <Icon name={c.key} /> {t(`collections.${c.key}.title`)}
          </button>
        ))}

        <span className="chip-sep" aria-hidden="true" />

        {categories.slice(1).map(c => (
          <button
            key={c.name}
            aria-pressed={category === c.name}
            className={`chip ${category === c.name ? 'is-active' : ''}`}
            onClick={() => onCategory(category === c.name ? 'All' : c.name)}
          >
            {categoryLabel(c.name, lang)}<span className="chip-count">{c.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
