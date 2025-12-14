import React, { useState } from 'react';
import { useTranslation } from '../contexts/TranslationContext';
import { Search, Save, Plus } from 'lucide-react';
import { INITIAL_TRANSLATIONS } from '../services/translationService';

export const AdminTranslations: React.FC = () => {
  const { currentLanguage, setLanguage, t, availableLanguages, updateTranslation } = useTranslation();
  const [filter, setFilter] = useState('');
  
  // We use the 'en' keys as the source of truth for keys
  const keys = Object.keys(INITIAL_TRANSLATIONS['en']);
  
  const filteredKeys = keys.filter(k => k.toLowerCase().includes(filter.toLowerCase()));

  const handleInputChange = (key: string, val: string) => {
    updateTranslation(currentLanguage.code, key, val);
  };

  return (
    <div className="space-y-6">
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Translation Management</h1>
           <p className="text-slate-500 dark:text-slate-400">Edit content for {currentLanguage.name}</p>
        </div>
        <div className="flex items-center gap-3">
            {availableLanguages.map(lang => (
                <button
                   key={lang.code}
                   onClick={() => setLanguage(lang.code)}
                   className={`px-3 py-1 rounded-full text-sm font-medium transition-colors border ${
                       currentLanguage.code === lang.code 
                       ? 'bg-primary-600 text-white border-primary-600' 
                       : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
                   }`}
                >
                    {lang.flag} {lang.code.toUpperCase()}
                </button>
            ))}
        </div>
      </div>

      <div className="bg-white dark:bg-dark-surface rounded-xl shadow-soft border border-slate-200 dark:border-slate-800 flex flex-col h-[calc(100vh-200px)]">
         {/* Toolbar */}
         <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 bg-slate-50/50 dark:bg-slate-800/30">
            <div className="relative flex-1 max-w-md">
               <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
               <input 
                  type="text" 
                  placeholder="Search keys..." 
                  className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 dark:text-white"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
               />
            </div>
            <button className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                <Plus size={16} /> Add Key
            </button>
         </div>

         {/* Table */}
         <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 dark:bg-slate-800/80 sticky top-0 z-10 backdrop-blur-sm">
                    <tr>
                        <th className="px-6 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700 w-1/3">Key</th>
                        <th className="px-6 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">
                            Translation ({currentLanguage.name})
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredKeys.map(key => (
                        <tr key={key} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                            <td className="px-6 py-4">
                                <code className="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded border border-slate-200 dark:border-slate-700">{key}</code>
                                <div className="text-xs text-slate-400 dark:text-slate-500 mt-1 truncate max-w-xs">{INITIAL_TRANSLATIONS['en'][key]}</div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="relative">
                                    <input 
                                        type="text" 
                                        className="w-full bg-transparent border-b border-transparent hover:border-slate-300 dark:hover:border-slate-600 focus:border-primary-500 dark:focus:border-primary-500 focus:outline-none py-1 transition-colors text-slate-900 dark:text-slate-200"
                                        defaultValue={t(key)}
                                        // On blur we could save, for now we assume state updates
                                        onBlur={(e) => handleInputChange(key, e.target.value)}
                                        dir={currentLanguage.dir}
                                    />
                                    <div className="absolute right-0 top-1 text-slate-300 dark:text-slate-600 pointer-events-none">
                                       <Save size={12} />
                                    </div>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
         </div>
         
         <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs text-center text-slate-500 dark:text-slate-400">
            Changes are saved to local session state. In a real app, this would persist to a backend.
         </div>
      </div>
    </div>
  );
};
