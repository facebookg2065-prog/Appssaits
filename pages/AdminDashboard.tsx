import React from 'react';
import { DASHBOARD_STATS } from '../services/mockData';
import { Users, Megaphone, DollarSign, Clock, TrendingUp } from 'lucide-react';
import { useTranslation } from '../contexts/TranslationContext';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  trend?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, trend }) => (
  <div className="bg-white dark:bg-dark-surface p-6 rounded-xl shadow-soft border border-slate-100 dark:border-slate-800 transition-colors">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${color} text-white shadow-md`}>
        {icon}
      </div>
    </div>
    {trend && (
      <div className="mt-4 flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 py-1 px-2 rounded-lg w-fit">
        <TrendingUp size={12} />
        {trend} vs last month
      </div>
    )}
  </div>
);

export const AdminDashboard: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">{t('admin.overview')}</h1>
        <p className="text-slate-500 dark:text-slate-400">{t('admin.welcome')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title={t('stats.publishers')} 
          value={DASHBOARD_STATS.totalPublishers} 
          icon={<Users size={20} />} 
          color="bg-primary-500"
          trend="+12%"
        />
        <StatCard 
          title={t('stats.ads')} 
          value={DASHBOARD_STATS.activeAds} 
          icon={<Megaphone size={20} />} 
          color="bg-secondary"
          trend="+5%"
        />
        <StatCard 
          title={t('stats.earnings')} 
          value={`$${DASHBOARD_STATS.totalEarnings.toLocaleString()}`} 
          icon={<DollarSign size={20} />} 
          color="bg-emerald-500"
          trend="+18%"
        />
        <StatCard 
          title={t('stats.pending')} 
          value={DASHBOARD_STATS.pendingAds} 
          icon={<Clock size={20} />} 
          color="bg-orange-400"
        />
      </div>

      {/* Charts Section */}
      <div className="bg-white dark:bg-dark-surface p-6 rounded-xl shadow-soft border border-slate-100 dark:border-slate-800">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">{t('admin.earnings')} & Visits</h3>
        <div className="h-80 w-full" dir="ltr">
          {/* Force LTR for charts to avoid rendering issues in RTL mode */}
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={DASHBOARD_STATS.monthlyVisits}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeOpacity={0.3} />
              <XAxis dataKey="name" stroke="#94a3b8" tick={{fontSize: 12}} />
              <YAxis yAxisId="left" stroke="#94a3b8" tick={{fontSize: 12}} />
              <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" tick={{fontSize: 12}} />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '12px', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  backgroundColor: '#ffffff',
                  color: '#1e293b' 
                }}
              />
              <Line yAxisId="left" type="monotone" dataKey="visits" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, fill: '#3b82f6'}} activeDot={{ r: 6 }} name="Visits" />
              <Line yAxisId="right" type="monotone" dataKey="earnings" stroke="#10b981" strokeWidth={3} dot={{r: 4, fill: '#10b981'}} name="Earnings ($)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
