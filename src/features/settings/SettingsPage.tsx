import { Card } from '../../shared/components/Card';
import { Button } from '../../shared/components/Button';
import { useTranslation } from '../i18n/LanguageContext';

export const SettingsPage = () => {
  const { t, language, setLanguage } = useTranslation();

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-slate-900">{t('settings')}</h2>
      <Card title={t('language')}>
        <p className="mb-3 text-sm text-slate-600">{t('settingsDescription')}</p>
        <div className="flex gap-2">
          <Button
            variant={language === 'en' ? 'primary' : 'outline'}
            onClick={() => setLanguage('en')}
          >
            English
          </Button>
          <Button
            variant={language === 'ar' ? 'primary' : 'outline'}
            onClick={() => setLanguage('ar')}
          >
            العربية
          </Button>
        </div>
      </Card>
    </div>
  );
};
