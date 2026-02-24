import { useMemo } from 'react';
import { useOrders } from '../orders/hooks';
import { calculateSalesBuckets, calculateStatusCounts, topDonutFlavors } from './utils';
import { DashboardStats } from './components/DashboardStats';
import { StatusSummary } from './components/StatusSummary';
import { TopDonutsChart } from './components/TopDonutsChart';
import { useTranslation } from '../i18n/LanguageContext';
import { Card } from '../../shared/components/Card';
import { formatDateTime } from '../../shared/lib/utils';
import { OrderStatusBadge } from '../orders/components/OrderStatusBadge';

export const DashboardPage = () => {
  const { data: orders = [], isLoading } = useOrders();
  const { t, isRTL } = useTranslation();

  const sales = useMemo(() => calculateSalesBuckets(orders), [orders]);
  const statusCounts = useMemo(() => calculateStatusCounts(orders), [orders]);
  const topFlavors = useMemo(() => topDonutFlavors(orders), [orders]);
  const latest = useMemo(() => orders.slice(0, 5), [orders]);

  if (isLoading) {
    return <p className="text-sm text-slate-500">Loading...</p>;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-slate-900">{t('dashboard')}</h2>
      <DashboardStats today={sales.today} week={sales.week} month={sales.month} />
      <StatusSummary counts={statusCounts} />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card title={t('top3Flavors')}>
            <TopDonutsChart data={topFlavors} />
          </Card>
        </div>
        <Card title={t('orders')} className="h-full">
          <div className="space-y-3">
            {latest.map((order) => (
              <div
                key={order.id}
                className={`flex items-center justify-between rounded-xl border border-slate-100 px-3 py-3 ${
                  isRTL ? 'text-right' : 'text-left'
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{order.customerName}</p>
                  <p className="text-xs text-slate-500">{formatDateTime(order.createdAt)}</p>
                </div>
                <OrderStatusBadge status={order.status} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
