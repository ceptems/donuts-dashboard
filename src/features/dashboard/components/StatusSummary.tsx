import { ORDER_STATUSES, STATUS_TONE } from '../../orders/constants';
import { useTranslation } from '../../i18n/LanguageContext';
import { Card } from '../../../shared/components/Card';
import { cn } from '../../../shared/lib/utils';

const toneBg: Record<string, string> = {
  gray: 'bg-slate-200',
  orange: 'bg-amber-200',
  blue: 'bg-blue-200',
  green: 'bg-emerald-200',
  red: 'bg-rose-200',
};

interface StatusSummaryProps {
  counts: Record<(typeof ORDER_STATUSES)[number], number>;
}

export const StatusSummary = ({ counts }: StatusSummaryProps) => {
  const { t } = useTranslation();

  return (
    <Card title={t('statusCounts')}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {ORDER_STATUSES.map((status) => (
          <div
            key={status}
            className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-center shadow-sm"
          >
            <div
              className={cn('mx-auto mb-2 h-2 w-10 rounded-full', toneBg[STATUS_TONE[status]])}
              aria-hidden
            />
            <p className="text-sm font-semibold text-slate-900">{t(status)}</p>
            <p className="text-lg font-bold text-primary-600">{counts[status] ?? 0}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};
