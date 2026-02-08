import { createContext, useContext, useState, useCallback } from 'react';
import translations from '../data/i18n';

const LangContext = createContext();

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('terminal-cv-lang');
    return saved === 'fr' ? 'fr' : 'en';
  });

  const t = translations[lang];

  const toggleLang = useCallback(() => {
    setLang(prev => {
      const next = prev === 'en' ? 'fr' : 'en';
      localStorage.setItem('terminal-cv-lang', next);
      return next;
    });
  }, []);

  return (
    <LangContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
