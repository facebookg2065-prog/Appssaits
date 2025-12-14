import React, { useState, useEffect } from 'react';
import { SoftwareApp, DownloadLink } from '../types';
import { APPS } from '../services/mockData';
import { fetchDownloadLinks } from '../services/mirroredService';
import { Download, CheckCircle, Server, Copy, ExternalLink, Calendar, HardDrive, Shield } from 'lucide-react';
import { useTranslation } from '../contexts/TranslationContext';

interface StoreDetailsProps {
  appId: string;
  onNavigate: (path: string) => void;
}

export const StoreDetails: React.FC<StoreDetailsProps> = ({ appId, onNavigate }) => {
  const [app, setApp] = useState<SoftwareApp | null>(null);
  const [links, setLinks] = useState<DownloadLink[]>([]);
  const [loadingLinks, setLoadingLinks] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const foundApp = APPS.find(a => a.id === appId);
    if (foundApp) {
      setApp(foundApp);
      // Simulate API call to get mirrors
      setLoadingLinks(true);
      fetchDownloadLinks(appId).then(data => {
        setLinks(data);
        setLoadingLinks(false);
      });
    }
  }, [appId]);

  const handleCopy = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!app) return <div className="p-10 text-center text-slate-500">App not found</div>;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header Info */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl shadow-soft border border-slate-100 dark:border-slate-700 p-6 md:p-8 mb-8 flex flex-col md:flex-row gap-8 items-start">
        <img src={app.iconUrl} alt={app.name} className="w-32 h-32 rounded-2xl shadow-lg ring-1 ring-slate-100 dark:ring-slate-700" />
        
        <div className="flex-1 w-full">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{app.name}</h1>
            <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold rounded-full uppercase tracking-wide border border-green-200 dark:border-green-800">{t('app.verified')}</span>
            <span className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-xs font-bold rounded-full border border-primary-100 dark:border-primary-800">{app.version}</span>
          </div>
          
          <p className="text-slate-600 dark:text-slate-300 text-lg mb-6 leading-relaxed">
            {app.description}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-100 dark:border-slate-700">
              <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">{t('app.updated')}</span>
              <div className="flex items-center gap-2 font-medium text-sm text-slate-900 dark:text-slate-200">
                <Calendar size={14} className="text-secondary" /> {app.releaseDate}
              </div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-100 dark:border-slate-700">
              <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">{t('app.size')}</span>
              <div className="flex items-center gap-2 font-medium text-sm text-slate-900 dark:text-slate-200">
                <HardDrive size={14} className="text-secondary" /> {app.size}
              </div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-100 dark:border-slate-700">
              <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">OS</span>
              <div className="flex items-center gap-2 font-medium text-sm text-slate-900 dark:text-slate-200">
                <Shield size={14} className="text-secondary" /> {app.os}
              </div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-100 dark:border-slate-700">
              <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">{t('app.downloads')}</span>
              <div className="flex items-center gap-2 font-medium text-sm text-slate-900 dark:text-slate-200">
                <Download size={14} className="text-secondary" /> {app.downloadCount.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Mirrors */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-dark-surface rounded-2xl shadow-soft border border-slate-100 dark:border-slate-700 overflow-hidden">
            <div className="bg-slate-900 dark:bg-slate-950 px-6 py-4 flex items-center justify-between border-b border-slate-800">
              <h3 className="text-white font-bold flex items-center gap-2">
                <Server size={18} className="text-secondary" /> 
                {t('app.mirrors')}
              </h3>
              <span className="text-xs text-slate-400">{t('app.mirrors_sub')}</span>
            </div>
            
            <div className="p-6">
              {loadingLinks ? (
                <div className="flex flex-col items-center justify-center py-10 space-y-3">
                  <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{t('app.fetching_mirrors')}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {links.map((link) => (
                    <div key={link.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-secondary hover:shadow-md transition-all gap-4 sm:gap-0">
                      <div className="flex items-center gap-3">
                        <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${link.status === 'Active' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-red-500'}`}></div>
                        <div>
                          <p className="font-bold text-slate-800 dark:text-white">{link.host}</p>
                          <span className="text-xs text-slate-500 dark:text-slate-400">Speed: <span className="text-secondary font-medium">{link.speed}</span></span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 self-end sm:self-auto">
                         <button 
                            onClick={() => handleCopy(link.id, link.url)}
                            className="p-2 text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-white dark:hover:bg-slate-700 rounded-lg transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-600"
                            title={t('app.copy')}
                          >
                            {copiedId === link.id ? <CheckCircle size={18} className="text-emerald-500" /> : <Copy size={18} />}
                         </button>
                         <a 
                           href={link.url}
                           target="_blank"
                           rel="noreferrer"
                           className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold text-white transition-all shadow-lg shadow-primary-500/20 ${
                             link.status === 'Active' ? 'bg-primary-600 hover:bg-primary-700 hover:scale-105' : 'bg-slate-400 cursor-not-allowed'
                           }`}
                         >
                           <Download size={16} />
                           {t('app.download')}
                         </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar: Ads or Related */}
        <div className="space-y-6">
           <div className="bg-gradient-to-br from-purple-600 to-indigo-600 dark:from-purple-800 dark:to-indigo-800 rounded-2xl p-6 text-white text-center shadow-lg relative overflow-hidden">
             <div className="relative z-10">
                <h4 className="font-bold text-lg mb-2">{t('sidebar.premium')}</h4>
                <p className="text-sm text-purple-100 mb-6">{t('sidebar.premium_text')}</p>
                <button className="bg-white text-purple-700 w-full py-3 rounded-lg font-bold hover:bg-purple-50 transition-colors shadow-md">
                {t('sidebar.upgrade')}
                </button>
             </div>
             {/* Abstract circles */}
             <div className="absolute top-0 left-0 w-32 h-32 bg-white opacity-10 rounded-full -translate-x-10 -translate-y-10 blur-xl"></div>
             <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-400 opacity-20 rounded-full translate-x-10 translate-y-10 blur-xl"></div>
           </div>
        </div>
      </div>
    </div>
  );
};
