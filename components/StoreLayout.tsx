import React, { useState } from 'react';
import { Search, Menu, X, Monitor, Smartphone, Grid } from 'lucide-react';
import { useTranslation } from '../contexts/TranslationContext';
import { LanguageSelector } from './LanguageSelector';
import { ThemeToggle } from './ThemeToggle';

interface StoreLayoutProps {
  children: React.ReactNode;
  onNavigate: (path: string) => void;
}

export const StoreLayout: React.FC<StoreLayoutProps> = ({ children, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useTranslation();

  const categories = [
    { name: t('nav.windows'), icon: <Monitor size={16} /> },
    { name: t('nav.android'), icon: <Smartphone size={16} /> },
    { name: t('nav.utilities'), icon: <Grid size={16} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-300">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-dark-surface/80 backdrop-blur-md border-b border-slate-200 dark:border-dark-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => onNavigate('/')}>
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-primary-500/30">
              S
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary-700 to-primary-500 bg-clip-text text-transparent hidden sm:block">
              {t('app.name')}
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => onNavigate('/')} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              {t('nav.home')}
            </button>
            {categories.map((cat, idx) => (
              <button key={idx} className="flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                {cat.icon}
                {cat.name}
              </button>
            ))}
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center gap-3 flex-1 md:flex-none justify-end">
            <div className="relative hidden lg:block">
              <Search className="absolute rtl:left-auto rtl:right-2.5 ltr:left-2.5 top-2.5 text-slate-400 dark:text-slate-500" size={18} />
              <input
                type="text"
                placeholder={t('nav.search_placeholder')}
                className="rtl:pr-9 rtl:pl-4 ltr:pl-9 ltr:pr-4 py-2 bg-slate-100 dark:bg-slate-800 border border-transparent focus:bg-white dark:focus:bg-dark-surface focus:border-primary-500 dark:focus:border-primary-500 rounded-full text-sm outline-none transition-all w-64 text-slate-900 dark:text-white"
              />
            </div>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:block"></div>
            <ThemeToggle />
            <LanguageSelector />
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2 text-slate-600 dark:text-slate-300" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-dark-surface border-b border-slate-200 dark:border-dark-border p-4">
            <input
              type="text"
              placeholder={t('nav.search_placeholder')}
              className="w-full mb-4 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-900 dark:text-white"
            />
            <nav className="flex flex-col gap-3">
              <button onClick={() => { onNavigate('/'); setIsMobileMenuOpen(false); }} className="text-left font-medium text-slate-900 dark:text-white hover:text-primary-600">
                {t('nav.home')}
              </button>
              {categories.map((cat, idx) => (
                <button key={idx} className="flex items-center gap-2 text-left text-slate-600 dark:text-slate-300 hover:text-primary-600">
                  {cat.icon} {cat.name}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-dark-surface border-t border-slate-200 dark:border-dark-border py-8 transition-colors duration-300">
        <div className="container mx-auto px-4 text-center text-slate-500 dark:text-slate-400 text-sm">
          <p>&copy; 2023 {t('app.name')}. {t('footer.rights')}</p>
          <div className="mt-4 flex justify-center gap-4">
            <a href="#" className="hover:text-primary-600 dark:hover:text-primary-400">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-primary-600 dark:hover:text-primary-400">{t('footer.terms')}</a>
          </div>
          <button 
             onClick={() => onNavigate('/admin')} 
             className="mt-8 text-xs text-slate-300 dark:text-slate-600 hover:text-slate-500 dark:hover:text-slate-400 underline"
          >
            {t('nav.admin')}
          </button>
        </div>
      </footer>
    </div>
  );
};
