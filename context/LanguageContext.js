'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import translations from '@/data/translations.json';

const LanguageContext = createContext(null);

const STORAGE_KEY = 'prezzies-lang';

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState('en');
  const [isTransitioning, setIsTransitioning] = useState(false);

  /* Hydrate from localStorage */
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ar' || saved === 'en') {
        setLocaleState(saved);
        document.documentElement.dir = saved === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = saved;
      }
    } catch {
      /* Fallback to en */
    }
  }, []);

  const setLocale = useCallback((newLocale) => {
    if (newLocale === locale) return;

    setIsTransitioning(true);

    /* Short delay for slide-flip animation */
    setTimeout(() => {
      setLocaleState(newLocale);
      document.documentElement.dir = newLocale === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = newLocale;
      localStorage.setItem(STORAGE_KEY, newLocale);

      setTimeout(() => setIsTransitioning(false), 300);
    }, 150);
  }, [locale]);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'en' ? 'ar' : 'en');
  }, [locale, setLocale]);

  const t = useCallback(
    (key) => translations[locale]?.[key] || translations.en?.[key] || key,
    [locale]
  );

  const isRTL = locale === 'ar';

  const value = { locale, isRTL, isTransitioning, setLocale, toggleLocale, t };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
