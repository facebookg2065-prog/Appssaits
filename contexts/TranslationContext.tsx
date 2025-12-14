import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, TranslationDictionary } from '../types';
import { SUPPORTED_LANGUAGES, INITIAL_TRANSLATIONS } from '../services/translationService';

interface TranslationContextType {
  currentLanguage: Language;
  setLanguage: (langCode: string) => void;
  t: (key: string) => string;
  availableLanguages: Language[];
  updateTranslation: (langCode: string, key: string, value: string) => void;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguageState] = useState<Language>(SUPPORTED_LANGUAGES[0]);
  const [translations, setTranslations] = useState<Record<string, TranslationDictionary>>(INITIAL_TRANSLATIONS);

  useEffect(() => {
    // 1. Check LocalStorage
    const savedLang = localStorage.getItem('softmarket_lang');
    if (savedLang) {
      const lang = SUPPORTED_LANGUAGES.find(l => l.code === savedLang);
      if (lang) {
        setLanguage(lang.code);
        return;
      }
    }

    // 2. Check Browser Language
    const browserLang = navigator.language.split('-')[0];
    const supported = SUPPORTED_LANGUAGES.find(l => l.code === browserLang);
    if (supported) {
      setLanguage(supported.code);
    }
  }, []);

  const setLanguage = (langCode: string) => {
    const lang = SUPPORTED_LANGUAGES.find(l => l.code === langCode);
    if (lang) {
      setCurrentLanguageState(lang);
      localStorage.setItem('softmarket_lang', langCode);
      
      // Update HTML direction
      document.documentElement.dir = lang.dir;
      document.documentElement.lang = lang.code;
    }
  };

  const t = (key: string): string => {
    const langDict = translations[currentLanguage.code];
    if (langDict && langDict[key]) {
      return langDict[key];
    }
    // Fallback to English if key missing
    const fallbackDict = translations['en'];
    if (fallbackDict && fallbackDict[key]) {
      return fallbackDict[key];
    }
    return key;
  };

  const updateTranslation = (langCode: string, key: string, value: string) => {
    setTranslations(prev => ({
      ...prev,
      [langCode]: {
        ...prev[langCode],
        [key]: value
      }
    }));
  };

  return (
    <TranslationContext.Provider value={{ 
      currentLanguage, 
      setLanguage, 
      t, 
      availableLanguages: SUPPORTED_LANGUAGES,
      updateTranslation
    }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
