import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, Language } from '../i18n/translations';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof translations['bn'];
  isEn: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('selectedLang');
      if (saved === 'en' || saved === 'bn') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'bn';
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem('selectedLang', newLang);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      const searchParams = new URLSearchParams(window.location.search);
      const pageParam = (searchParams.get('page') || '').toLowerCase();
      const isDedicatedSubpage =
        pageParam === 'invitation' ||
        pageParam === 'founder' ||
        pageParam === 'founder-profile' ||
        pageParam === 'terms' ||
        pageParam === 'privacy' ||
        pageParam === 'refund' ||
        path === '/invitation' ||
        path === '/invitation/' ||
        hash === '#invitation' ||
        hash === '#invitation-page' ||
        path === '/founder' ||
        path === '/founder/' ||
        path === '/founder-profile' ||
        hash === '#founder-profile' ||
        path === '/terms' ||
        path === '/terms/' ||
        hash === '#terms' ||
        path === '/privacy' ||
        path === '/privacy/' ||
        hash === '#privacy' ||
        path === '/refund' ||
        path === '/refund/' ||
        hash === '#refund';

      if (!isDedicatedSubpage) {
        document.title =
          lang === 'en'
            ? 'Zikrullah Foundation | In the Light of Qur’an & Sunnah'
            : 'Zikrullah Foundation | জিকরুল্লাহ ফাউন্ডেশন';
      }
      if (lang === 'en') {
        document.body.classList.add('lang-en');
        document.body.classList.remove('lang-bn');
      } else {
        document.body.classList.add('lang-bn');
        document.body.classList.remove('lang-en');
      }
    }
  }, [lang]);

  const value: LanguageContextType = {
    lang,
    setLang,
    t: translations[lang],
    isEn: lang === 'en',
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
