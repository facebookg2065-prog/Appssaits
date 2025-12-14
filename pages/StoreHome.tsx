import React from 'react';
import { SoftwareApp } from '../types';
import { Download, Star, Monitor, Smartphone, Apple } from 'lucide-react';
import { APPS } from '../services/mockData';
import { useTranslation } from '../contexts/TranslationContext';

interface StoreHomeProps {
  onNavigate: (path: string) => void;
}

export const StoreHome: React.FC<StoreHomeProps> = ({ onNavigate }) => {
  const { t } = useTranslation();

  const getOsIcon = (os: string) => {
    switch (os) {
      case 'Windows': return <Monitor size={14} />;
      case 'Android': return <Smartphone size={14} />;
      case 'macOS': return <Apple size={14} />;
      default: return <Monitor size={14} />;
    }
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r rtl:bg-gradient-to-l from-primary-600 to-indigo-700 dark:from-primary-800 dark:to-indigo-900 rounded-3xl p-8 md:p-12 text-white shadow-glow relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight tracking-tight">{t('hero.title')}</h1>
          <p className="text-blue-100 text-lg mb-8 opacity-90 leading-relaxed">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-white text-primary-700 px-8 py-3.5 rounded-full font-bold hover:bg-slate-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              {t('hero.browse')}
            </button>
            <button className="bg-primary-900/30 backdrop-blur-md text-white border border-white/20 px-8 py-3.5 rounded-full font-bold hover:bg-primary-900/50 transition-all">
              {t('hero.latest')}
            </button>
          </div>
        </div>
        {/* Decorative Circles with new palette */}
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-secondary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse rtl:left-[-5rem] rtl:right-auto"></div>
        <div className="absolute right-20 -bottom-32 w-80 h-80 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-40 rtl:left-20 rtl:right-auto"></div>
      </section>

      {/* Featured Apps Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{t('section.featured')}</h2>
          <a href="#" className="text-primary-600 dark:text-primary-400 font-medium hover:text-primary-700 dark:hover:text-primary-300 transition-colors">{t('section.view_all')}</a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {APPS.map((app) => (
            <div 
              key={app.id} 
              className="group bg-white dark:bg-dark-surface rounded-2xl border border-slate-100 dark:border-slate-700 shadow-soft hover:shadow-lg hover:border-primary-200 dark:hover:border-primary-800 hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col h-full"
              onClick={() => onNavigate(`/app/${app.id}`)}
            >
              <div className="p-5 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <img src={app.iconUrl} alt={app.name} className="w-16 h-16 rounded-2xl object-cover shadow-md group-hover:scale-105 transition-transform duration-300" />
                  <span className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 font-medium">
                    {getOsIcon(app.os)} {app.os}
                  </span>
                </div>
                
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{app.name}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2">{app.shortDescription}</p>
                
                <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 border-t border-slate-50 dark:border-slate-700 pt-3 mt-auto">
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star size={14} fill="currentColor" />
                    <span className="font-bold text-slate-700 dark:text-slate-300">{app.rating}</span>
                  </div>
                  <span>{app.size}</span>
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 px-5 py-3 flex items-center justify-between group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 transition-colors border-t border-slate-100 dark:border-slate-700">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 group-hover:text-primary-600 dark:group-hover:text-primary-400">{t('app.free_download')}</span>
                <Download size={16} className="text-slate-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
