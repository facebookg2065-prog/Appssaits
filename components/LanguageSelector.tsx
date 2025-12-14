import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from '../contexts/TranslationContext';
import { Globe, ChevronDown } from 'lucide-react';

export const LanguageSelector: React.FC = () => {
  const { currentLanguage, setLanguage, availableLanguages } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300 text-sm font-medium border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
      >
        <Globe size={18} />
        <span className="hidden sm:inline">{currentLanguage.name}</span>
        <span className="sm:hidden">{currentLanguage.code.toUpperCase()}</span>
        <ChevronDown size={14} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-surface rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 py-2 z-50 animate-in fade-in zoom-in-95 duration-200">
            {availableLanguages.map((lang) => (
                <button
                    key={lang.code}
                    onClick={() => {
                        setLanguage(lang.code);
                        setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-800
                      ${currentLanguage.code === lang.code ? 'text-primary-600 font-bold bg-primary-50/50 dark:bg-primary-900/20' : 'text-slate-600 dark:text-slate-300'}
                    `}
                >
                    <span className="flex items-center gap-3">
                        <span className="text-lg leading-none">{lang.flag}</span>
                        {lang.name}
                    </span>
                    {currentLanguage.code === lang.code && (
                        <div className="w-1.5 h-1.5 rounded-full bg-primary-600"></div>
                    )}
                </button>
            ))}
            <div className="border-t border-slate-100 dark:border-slate-700 mt-2 pt-2 px-4">
                <p className="text-xs text-slate-400 dark:text-slate-500 text-center">Auto-detect enabled</p>
            </div>
        </div>
      )}
    </div>
  );
};
