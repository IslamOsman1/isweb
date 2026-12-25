import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { translations } from './translations';
import { SUPPORTED_LANGUAGES, getLanguageMeta } from './languages';

const LanguageContext = createContext();
const LANGUAGE_STORAGE_KEY = 'isweb_active_lang';
const INCLUDED_CODES = SUPPORTED_LANGUAGES.map((l) => l.code).join(',');

function setGoogleTranslateCookie(value) {
  const host = window.location.hostname;
  const expires = value ? '' : '; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  document.cookie = `googtrans=${value}${expires}; path=/`;
  if (host && host.includes('.') && !/^\d+(\.\d+)+$/.test(host)) {
    document.cookie = `googtrans=${value}${expires}; path=/; domain=.${host}`;
  }
}

function getInitialLanguage() {
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  if (urlLang && SUPPORTED_LANGUAGES.some((l) => l.code === urlLang)) return urlLang;

  const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (saved && SUPPORTED_LANGUAGES.some((l) => l.code === saved)) return saved;

  return 'ar';
}

function ensureTranslateScript() {
  if (document.getElementById('isweb-gt-script')) return;

  let container = document.getElementById('google_translate_element');
  if (!container) {
    container = document.createElement('div');
    container.id = 'google_translate_element';
    container.className = 'gt-hidden-container';
    container.setAttribute('aria-hidden', 'true');
    document.body.appendChild(container);
  }

  window.googleTranslateElementInit = () => {
    if (!window.google?.translate?.TranslateElement) return;
    new window.google.translate.TranslateElement(
      {
        pageLanguage: 'en',
        includedLanguages: INCLUDED_CODES,
        autoDisplay: false,
      },
      'google_translate_element'
    );
  };

  const script = document.createElement('script');
  script.id = 'isweb-gt-script';
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  script.async = true;
  document.body.appendChild(script);
}

function triggerGoogleTranslate(targetCode, attempts = 0) {
  const combo = document.querySelector('.goog-te-combo');
  if (!combo) {
    if (attempts < 25) {
      setTimeout(() => triggerGoogleTranslate(targetCode, attempts + 1), 220);
    }
    return;
  }
  if (combo.value !== targetCode) {
    combo.value = targetCode;
    combo.dispatchEvent(new Event('change'));
  }
}

export const LanguageProvider = ({ children }) => {
  const [activeLang, setActiveLang] = useState(getInitialLanguage);
  const meta = getLanguageMeta(activeLang);
  // Native copy switches between Arabic and English; other 18 languages translate cleanly from English
  const lang = activeLang === 'ar' ? 'ar' : 'en';

  const t = useCallback(
    (path) => {
      const keys = path.split('.');
      let result = translations[lang];
      keys.forEach((key) => {
        if (result) result = result[key];
      });
      return result || path;
    },
    [lang]
  );

  const setLanguage = useCallback((code) => {
    const valid = SUPPORTED_LANGUAGES.some((l) => l.code === code) ? code : 'ar';
    const previous = activeLang;
    setActiveLang(valid);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, valid);

    if (valid === 'ar' || valid === 'en') {
      setGoogleTranslateCookie('');
      // If returning from a Google-translated state, reload cleanly so original crisp DOM text restores
      if (previous !== 'ar' && previous !== 'en') {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', valid);
        window.location.href = url.toString();
      }
    } else {
      ensureTranslateScript();
      setGoogleTranslateCookie(`/en/${valid}`);
      setTimeout(() => triggerGoogleTranslate(valid), 120);
    }
  }, [activeLang]);

  const toggleLanguage = useCallback(() => {
    setLanguage(activeLang === 'ar' ? 'en' : 'ar');
  }, [activeLang, setLanguage]);

  useEffect(() => {
    document.documentElement.dir = meta.dir;
    document.documentElement.lang = activeLang;
    localStorage.setItem(LANGUAGE_STORAGE_KEY, activeLang);

    const url = new URL(window.location.href);
    url.searchParams.set('lang', activeLang);
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);

    if (activeLang !== 'ar' && activeLang !== 'en') {
      ensureTranslateScript();
      setGoogleTranslateCookie(`/en/${activeLang}`);
      triggerGoogleTranslate(activeLang);
    } else {
      setGoogleTranslateCookie('');
    }
  }, [activeLang, meta.dir]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        activeLang,
        activeLanguage: meta,
        languages: SUPPORTED_LANGUAGES,
        setLanguage,
        toggleLanguage,
        t,
      }}
    >
      <div className="min-h-screen bg-[#050810] text-slate-50">
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
