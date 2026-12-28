import { useCallback, useEffect, useMemo, useState } from 'react';
import { ui } from '../data/content';
import { setStageTheme } from '../three/stage';
import { PreferencesContext } from './context';

const store = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private browsing: the choice simply lasts for this visit.
  }
};

const PreferencesProvider = ({ children }) => {
  // index.html resolves both values before first paint.
  const [lang, setLangState] = useState(() => document.documentElement.lang === 'id' ? 'id' : 'en');
  const [theme, setThemeState] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = ui.meta.title[lang];
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.meta.description[lang]);
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#000000' : '#ffffff');
    setStageTheme(theme);
  }, [theme]);

  const setLang = useCallback((next) => {
    store('lang', next);
    setLangState(next);
    // Keep a shared ?lang= link in step with the visible language.
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', next);
      window.history.replaceState(null, '', url);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      store('theme', next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      lang,
      theme,
      setLang,
      toggleTheme,
      t: (text) => (text && typeof text === 'object' ? text[lang] : text),
    }),
    [lang, theme, setLang, toggleTheme],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
};

export default PreferencesProvider;
