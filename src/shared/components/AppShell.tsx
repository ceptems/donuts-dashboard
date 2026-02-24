import { useState } from 'react';
import type { ReactNode } from 'react';
import { Sidebar, type NavKey } from './Sidebar';
import { Navbar } from './Navbar';
import { useTranslation } from '../../features/i18n/LanguageContext';
import { cn } from '../lib/utils';

interface AppShellProps {
  active: NavKey;
  onNavigate: (key: NavKey) => void;
  children: ReactNode;
}

export const AppShell = ({ active, onNavigate, children }: AppShellProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isRTL } = useTranslation();

  return (
    <div className={`flex min-h-screen bg-slate-50 ${isRTL ? 'rtl' : 'ltr'}`}>
      <Sidebar
        active={active}
        onNavigate={onNavigate}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className={cn('flex flex-1 flex-col', isRTL ? 'md:pr-72' : 'md:pl-72')}>
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 md:p-6">
          <div className="mx-auto max-w-6xl space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
};
