import React from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { StoreLayout } from './components/StoreLayout';
import { AdminLayout } from './components/AdminLayout';
import { StoreHome } from './pages/StoreHome';
import { StoreDetails } from './pages/StoreDetails';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminPublishers } from './pages/AdminPublishers';
import { AdminTranslations } from './pages/AdminTranslations';
import { TranslationProvider } from './contexts/TranslationContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { useParams } from 'react-router-dom';

// Wrapper to handle navigation prop injection for components not directly under Routes
const StoreWrapper: React.FC = () => {
  const navigate = useNavigate();
  return (
    <StoreLayout onNavigate={navigate}>
       <Routes>
         <Route path="/" element={<StoreHome onNavigate={navigate} />} />
         <Route path="/app/:id" element={<StoreDetailsWrapper />} />
       </Routes>
    </StoreLayout>
  );
};

// Hook wrapper to get params
const StoreDetailsWrapper = () => {
  const { id } = useParams<{id: string}>();
  const navigate = useNavigate();
  return <StoreDetails appId={id || ''} onNavigate={navigate} />;
}

const AdminWrapper: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  return (
    <AdminLayout onNavigate={navigate} currentPath={location.pathname}>
      <Routes>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/publishers" element={<AdminPublishers />} />
        <Route path="/translations" element={<AdminTranslations />} />
        <Route path="/ads" element={<div className="p-4 bg-white dark:bg-dark-surface rounded-lg border dark:border-slate-800 text-slate-800 dark:text-white">Ads Management (Coming Soon)</div>} />
        <Route path="/earnings" element={<div className="p-4 bg-white dark:bg-dark-surface rounded-lg border dark:border-slate-800 text-slate-800 dark:text-white">Earnings Report (Coming Soon)</div>} />
        <Route path="/settings" element={<div className="p-4 bg-white dark:bg-dark-surface rounded-lg border dark:border-slate-800 text-slate-800 dark:text-white">Global Settings (Coming Soon)</div>} />
      </Routes>
    </AdminLayout>
  );
}

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <TranslationProvider>
        <Router>
          <Routes>
            <Route path="/admin/*" element={<AdminWrapper />} />
            <Route path="/*" element={<StoreWrapper />} />
          </Routes>
        </Router>
      </TranslationProvider>
    </ThemeProvider>
  );
};

export default App;
