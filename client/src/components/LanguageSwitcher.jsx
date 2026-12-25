import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Search } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function LanguageSwitcher() {
  const { activeLanguage, languages, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const filtered = languages.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.englishName.toLowerCase().includes(q) ||
      item.label.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q)
    );
  });

  return (
    <div className="lang-switcher notranslate" ref={wrapperRef}>
      <button
        type="button"
        className="lang-trigger"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select language"
      >
        <Globe size={15} />
        <span>{activeLanguage.label}</span>
        <ChevronDown size={14} className={open ? 'is-rotated' : ''} />
      </button>

      {open && (
        <div className="lang-popover" role="listbox" aria-label="20 languages">
          <div className="lang-search">
            <Search size={14} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 20 languages..."
              autoFocus
            />
          </div>
          <div className="lang-grid">
            {filtered.map((item) => {
              const selected = item.code === activeLanguage.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={selected ? 'lang-option is-active' : 'lang-option'}
                  onClick={() => {
                    setLanguage(item.code);
                    setOpen(false);
                    setQuery('');
                  }}
                >
                  <div>
                    <strong>{item.name}</strong>
                    <small>{item.englishName}</small>
                  </div>
                  {selected ? <Check size={14} /> : <span className="lang-code">{item.label}</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
