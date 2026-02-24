import { useState } from 'react';
import type { FormEvent } from 'react';
import { Cookie } from 'lucide-react';
import { Input } from '../../shared/components/Input';
import { Button } from '../../shared/components/Button';
import { useAuth } from './AuthContext';
import { useTranslation } from '../i18n/LanguageContext';

export const LoginPage = () => {
  const { login } = useAuth();
  const { t, isRTL } = useTranslation();
  const [email, setEmail] = useState('owner@donuts.shop');
  const [password, setPassword] = useState('sweet123');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div className={`flex min-h-screen items-center justify-center bg-slate-50 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-100 bg-white/90 p-8 shadow-2xl">
        <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-primary-100 blur-2xl" aria-hidden />
        <div className="absolute -bottom-10 -right-6 h-28 w-28 rounded-full bg-orange-100 blur-2xl" aria-hidden />
        <div className="relative space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500 text-white shadow-lg">
              <Cookie className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-primary-600">{t('shopName')}</p>
              <h1 className="text-2xl font-bold text-slate-900">{t('login')}</h1>
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <Input
              label={t('email')}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="owner@donuts.shop"
              required
            />
            <Input
              label={t('password')}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="•••••••"
              required
            />
            <Button type="submit" fullWidth>
              {t('signIn')}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
