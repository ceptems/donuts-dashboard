import { Menu, Globe2, LogOut } from 'lucide-react';
import { Button } from './Button';
import { useTranslation } from '../../features/i18n/LanguageContext';
import { useAuth } from '../../features/auth/AuthContext';

interface NavbarProps {
  onMenuClick: () => void;
}

export const Navbar = ({ onMenuClick }: NavbarProps) => {
  const { t, language, setLanguage } = useTranslation();
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-100 bg-white/70 px-4 backdrop-blur">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          className="md:hidden"
          onClick={onMenuClick}
          aria-label="Toggle navigation"
        >
          <Menu className="h-5 w-5 text-slate-700" />
        </Button>
        <div>
          <p className="text-xs uppercase tracking-widest text-primary-600">{t('shopName')}</p>
          <p className="text-sm font-semibold text-slate-900">{t('welcome')}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex rounded-full bg-slate-100 p-1">
          <button
            className={`rounded-full px-3 py-1 text-xs font-semibold ${language === 'en' ? 'bg-white shadow-sm' : ''}`}
            onClick={() => setLanguage('en')}
          >
            EN
          </button>
          <button
            className={`rounded-full px-3 py-1 text-xs font-semibold ${language === 'ar' ? 'bg-white shadow-sm' : ''}`}
            onClick={() => setLanguage('ar')}
          >
            AR
          </button>
        </div>
        <Globe2 className="h-5 w-5 text-slate-500" />
        {user && (
          <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-800">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-white">
              {user.email[0]?.toUpperCase() ?? 'U'}
            </span>
            <span className="hidden sm:block">{user.email}</span>
            <Button variant="ghost" onClick={logout} aria-label={t('logout')}>
              <LogOut className="h-4 w-4 text-slate-600" />
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};
