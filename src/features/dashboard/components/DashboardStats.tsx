import { CalendarDays, CalendarRange, Sunrise } from 'lucide-react';
import { Card } from '../../../shared/components/Card';
import { formatCurrency } from '../../../shared/lib/utils';
import { useTranslation } from '../../i18n/LanguageContext';

interface DashboardStatsProps {
  today: number;
  week: number;
  month: number;
}

const items = [
  { key: 'today', icon: Sunrise, color: 'from-primary-500/10 to-primary-500/30', accent: 'text-primary-600' },
  { key: 'thisWeek', icon: CalendarRange, color: 'from-blue-500/10 to-blue-500/30', accent: 'text-blue-600' },
  { key: 'thisMonth', icon: CalendarDays, color: 'from-emerald-500/10 to-emerald-500/30', accent: 'text-emerald-600' },
] as const;

export const DashboardStats = ({ today, week, month }: DashboardStatsProps) => {
  const { t } = useTranslation();
  const values: Record<string, number> = { today, thisWeek: week, thisMonth: month };

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map(({ key, icon: Icon, color, accent }) => (
        <Card key={key} className="overflow-hidden border-none bg-white/80 shadow-card">
          <div className="flex items-center gap-3">
            <div className={`rounded-2xl bg-gradient-to-br ${color} p-3 text-primary-600`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('totalSales')} · {t(key as any)}
              </p>
              <p className={`text-xl font-bold ${accent}`}>{formatCurrency(values[key])}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
