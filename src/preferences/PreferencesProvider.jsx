import { useCallback, useEffect, useMemo, useState } from 'react';
import { ui } from '../data/content';
import { PreferencesContext } from './context';

const PreferencesProvider = ({ children }) => {
  // index.html resolves the language before first paint.
  const [lang, setLangState] = useState(() => (document.documentElement.lang === 'id' ? 'id' : 'en'));

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = ui.meta.title[lang];
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.meta.description[lang]);
  }, [lang]);

  const setLang = useCallback((next) => {
    try {
      localStorage.setItem('lang', next);
    } catch {
      // Private browsing: the choice simply lasts for this visit.
    }
    setLangState(next);
    // Keep a shared ?lang= link in step with the visible language.
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', next);
      window.history.replaceState(null, '', url);
    }
  }, []);

  const value = useMemo(
    () => ({ lang, setLang, t: (text) => (text && typeof text === 'object' ? text[lang] : text) }),
    [lang, setLang],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
};

export default PreferencesProvider;
