import React from 'react';
import { LayoutDashboard, Users, Megaphone, DollarSign, Settings, LogOut, Globe } from 'lucide-react';
import { useTranslation } from '../contexts/TranslationContext';
import { LanguageSelector } from './LanguageSelector';
import { ThemeToggle } from './ThemeToggle';

interface AdminLayoutProps {
  children: React.ReactNode;
  onNavigate: (path: string) => void;
  currentPath: string;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children, onNavigate, currentPath }) => {
  const { t } = useTranslation();

  const menuItems = [
    { id: 'dashboard', label: t('admin.dashboard'), icon: <LayoutDashboard size={20} />, path: '/admin' },
    { id: 'publishers', label: t('admin.publishers'), icon: <Users size={20} />, path: '/admin/publishers' },
    { id: 'ads', label: t('admin.ads'), icon: <Megaphone size={20} />, path: '/admin/ads' },
    { id: 'earnings', label: t('admin.earnings'), icon: <DollarSign size={20} />, path: '/admin/earnings' },
    { id: 'translations', label: t('admin.translations'), icon: <Globe size={20} />, path: '/admin/translations' },
    { id: 'settings', label: t('admin.settings'), icon: <Settings size={20} />, path: '/admin/settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-dark-bg flex font-sans transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 dark:bg-black text-slate-300 flex flex-col fixed h-full shadow-2xl z-20 hidden lg:flex ltr:left-0 rtl:right-0">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white tracking-tight">Admin<span className="text-primary-500">Panel</span></h2>
        </div>
        
        <nav className="flex-grow p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                currentPath === item.path 
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-900/50' 
                  : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-4">
           {/* Controls for Sidebar */}
           <div className="flex justify-center gap-3">
             <ThemeToggle />
             <LanguageSelector />
           </div>
           
           <button 
             onClick={() => onNavigate('/')}
             className="w-full flex items-center gap-3 px-4 py-2 text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
           >
             <LogOut size={20} />
             <span>{t('admin.exit')}</span>
           </button>
        </div>
      </aside>

      {/* Content Area */}
      <div className="flex-1 lg:ltr:ml-64 lg:rtl:mr-64 flex flex-col transition-all duration-300">
        <header className="bg-white dark:bg-dark-surface shadow-sm dark:shadow-slate-900 h-16 flex items-center justify-between px-6 lg:hidden">
            <h1 className="font-bold text-slate-800 dark:text-white">Admin Panel</h1>
            <div className="flex items-center gap-4">
                <ThemeToggle />
                <LanguageSelector />
                <button className="text-sm text-primary-600 dark:text-primary-400" onClick={() => onNavigate('/')}>{t('admin.exit')}</button>
            </div>
        </header>

        <main className="p-6 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
