import type { ComponentType } from 'react';
import { LayoutDashboard, ShoppingBag, Settings } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTranslation } from '../../features/i18n/LanguageContext';

export type NavKey = 'dashboard' | 'orders' | 'settings';

interface SidebarProps {
  active: NavKey;
  onNavigate: (key: NavKey) => void;
  isOpen: boolean;
  onClose: () => void;
}

const navItems: { key: NavKey; icon: ComponentType<any> }[] = [
  { key: 'dashboard', icon: LayoutDashboard },
  { key: 'orders', icon: ShoppingBag },
  { key: 'settings', icon: Settings },
];

export const Sidebar = ({ active, onNavigate, isOpen, onClose }: SidebarProps) => {
  const { t, isRTL } = useTranslation();

  const content = (
    <nav className="flex h-full flex-col gap-2 p-4">
      <div className="mb-4 rounded-2xl bg-gradient-to-br from-primary-500 via-primary-500/90 to-orange-400 p-4 text-white shadow-lg">
        <p className="text-xs uppercase tracking-wide text-white/80">{t('shopName')}</p>
        <p className="text-lg font-bold">{t('dashboard')}</p>
      </div>
      {navItems.map(({ key, icon: Icon }) => (
        <button
          key={key}
          onClick={() => {
            onNavigate(key);
            onClose();
          }}
          className={cn(
            'flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition',
            isRTL ? 'justify-end' : 'justify-start',
            active === key
              ? 'bg-primary-50 text-primary-700 shadow-sm'
              : 'text-slate-600 hover:bg-slate-50',
          )}
        >
          <Icon className="h-5 w-5" />
          <span>{t(key)}</span>
        </button>
      ))}
    </nav>
  );

  return (
    <>
      <div
        className={cn(
          'fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-sm md:hidden',
          isOpen ? 'block' : 'hidden',
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 h-full w-72 border-r border-slate-100 bg-white shadow-xl transition-transform md:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          isRTL && 'right-0 left-auto',
        )}
      >
        {content}
      </aside>
    </>
  );
};
