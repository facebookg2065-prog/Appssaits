import React from 'react';
import { PUBLISHERS } from '../services/mockData';
import { MoreVertical, Check, X, ShieldAlert } from 'lucide-react';
import { useTranslation } from '../contexts/TranslationContext';

export const AdminPublishers: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">{t('admin.publishers')}</h1>
        <button className="bg-primary-600 text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/20">
          {t('btn.add_publisher')}
        </button>
      </div>

      <div className="bg-white dark:bg-dark-surface rounded-xl shadow-soft border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-500 dark:text-slate-400 font-semibold tracking-wider">
                <th className="px-6 py-4 rtl:text-right">{t('table.name')}</th>
                <th className="px-6 py-4 rtl:text-right">{t('table.email')}</th>
                <th className="px-6 py-4 text-center">{t('table.active_ads')}</th>
                <th className="px-6 py-4 text-right rtl:text-left">{t('table.earnings')}</th>
                <th className="px-6 py-4 text-center">{t('table.status')}</th>
                <th className="px-6 py-4 text-right rtl:text-left">{t('table.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {PUBLISHERS.map((pub) => (
                <tr key={pub.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">{pub.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{pub.email}</td>
                  <td className="px-6 py-4 text-sm text-slate-900 dark:text-slate-200 text-center">{pub.activeAds}</td>
                  <td className="px-6 py-4 text-sm font-bold text-emerald-600 dark:text-emerald-400 text-right rtl:text-left">
                    ${pub.totalEarnings.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2.5 py-1 text-xs font-bold rounded-full border ${
                      pub.status === 'Active' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800' :
                      pub.status === 'Pending' ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-800' :
                      'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-100 dark:border-red-800'
                    }`}>
                      {pub.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right rtl:text-left">
                    <div className="flex items-center justify-end rtl:justify-start gap-2">
                       {pub.status === 'Pending' && (
                         <>
                           <button className="p-1.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-lg transition-colors"><Check size={16}/></button>
                           <button className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"><X size={16}/></button>
                         </>
                       )}
                       {pub.status === 'Active' && (
                          <button className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                            <MoreVertical size={16} />
                          </button>
                       )}
                       {pub.status === 'Banned' && (
                         <ShieldAlert size={16} className="text-red-400" />
                       )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
