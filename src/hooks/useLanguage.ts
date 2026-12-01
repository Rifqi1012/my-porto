import { useCallback, useEffect, useState } from 'react';

export type LanguageCode = 'en' | 'id';

const STORAGE_KEY = 'portfolio-lang';

function readInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // Ignore storage failures in restricted browsing contexts.
  }
  const htmlLang = document.documentElement.lang?.toLowerCase();
  if (htmlLang === 'id') return 'id';
  return 'en';
}

export function useLanguage() {
  const [language, setLanguage] = useState<LanguageCode>(readInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === 'en' ? 'Rifqi | Portfolio' : 'Rifqi | Portofolio';
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage failures in restricted browsing contexts.
    }
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'en' ? 'id' : 'en'));
  }, []);

  return { language, setLanguage, toggleLanguage };
}
