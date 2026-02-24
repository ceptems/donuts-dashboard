import type { Order } from '../../../shared/lib/types';
import { formatCurrency, formatDateTime } from '../../../shared/lib/utils';
import { useTranslation } from '../../i18n/LanguageContext';
import { OrderStatusBadge } from './OrderStatusBadge';

interface OrdersTableProps {
  orders: Order[];
  onSelect: (order: Order) => void;
  isRTL: boolean;
}

export const OrdersTable = ({ orders, onSelect, isRTL }: OrdersTableProps) => {
  const { t } = useTranslation();

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-slate-50">
            <tr className={isRTL ? 'text-right' : 'text-left'}>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600">
                {t('orderId')}
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600">
                {t('customer')}
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600">
                {t('createdAt')}
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600">
                {t('total')}
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600">
                {t('status')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {orders.length === 0 && (
              <tr>
                <td className="px-4 py-6 text-center text-sm text-slate-500" colSpan={5}>
                  {t('noOrders')}
                </td>
              </tr>
            )}
            {orders.map((order) => (
              <tr
                key={order.id}
                onClick={() => onSelect(order)}
                className={
                  'cursor-pointer transition hover:bg-primary-50/60 ' + (isRTL ? 'text-right' : 'text-left')
                }
              >
                <td className="px-4 py-3 text-sm font-semibold text-primary-700">{order.id}</td>
                <td className="px-4 py-3 text-sm text-slate-800">{order.customerName}</td>
                <td className="px-4 py-3 text-sm text-slate-600">{formatDateTime(order.createdAt)}</td>
                <td className="px-4 py-3 text-sm font-semibold text-slate-900">{formatCurrency(order.total)}</td>
                <td className="px-4 py-3 text-sm">
                  <OrderStatusBadge status={order.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
