import { useState } from 'react';
import { AppShell } from './shared/components/AppShell';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { OrdersPage } from './features/orders/OrdersPage';
import { SettingsPage } from './features/settings/SettingsPage';
import { useAuth } from './features/auth/AuthContext';
import { LoginPage } from './features/auth/LoginPage';
import type { NavKey } from './shared/components/Sidebar';

const App = () => {
  const { isAuthenticated } = useAuth();
  const [view, setView] = useState<NavKey>('dashboard');

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <AppShell active={view} onNavigate={setView}>
      {view === 'dashboard' && <DashboardPage />}
      {view === 'orders' && <OrdersPage />}
      {view === 'settings' && <SettingsPage />}
    </AppShell>
  );
};

export default App;
