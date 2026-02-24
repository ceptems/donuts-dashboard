import { X, Truck, ChefHat, CheckCircle } from 'lucide-react';
import { Button } from '../../../shared/components/Button';
import { formatCurrency, formatDateTime } from '../../../shared/lib/utils';
import type { Order, OrderStatus } from '../../../shared/lib/types';
import { useTranslation } from '../../i18n/LanguageContext';
import { OrderStatusBadge } from './OrderStatusBadge';

interface OrderDrawerProps {
  order: Order | null;
  onClose: () => void;
  onAdvance: (nextStatus: OrderStatus) => void;
  nextStatus: OrderStatus | null;
  isUpdating: boolean;
  isRTL: boolean;
}

export const OrderDrawer = ({
  order,
  onClose,
  onAdvance,
  nextStatus,
  isUpdating,
  isRTL,
}: OrderDrawerProps) => {
  const { t } = useTranslation();

  if (!order) return null;

  return (
    <div className="fixed inset-0 z-40 flex">
      <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm" onClick={onClose} />
      <aside
        dir={isRTL ? 'rtl' : 'ltr'}
        className="relative ml-auto flex h-full w-full max-w-xl flex-col overflow-y-auto bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex flex-col">
            <p className="text-xs uppercase tracking-wide text-slate-500">{t('orderId')}</p>
            <h3 className="text-lg font-semibold text-slate-900">{order.id}</h3>
          </div>
          <div className="flex items-center gap-2">
            <OrderStatusBadge status={order.status} />
            <Button variant="ghost" onClick={onClose} aria-label={t('close')}>
              <X className="h-5 w-5 text-slate-600" />
            </Button>
          </div>
        </div>

        <div className="space-y-4 px-5 py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">{order.customerName}</p>
              <p className="text-xs text-slate-500">{formatDateTime(order.createdAt)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-wide text-slate-500">{t('total')}</p>
              <p className="text-lg font-semibold text-primary-600">{formatCurrency(order.total)}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t('paymentMethod')}</p>
            <p className="mt-1 text-sm text-slate-800">{t('cashOnDelivery')}</p>
          </div>

          <div className="rounded-xl border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <ChefHat className="h-4 w-4 text-primary-500" />
                {t('items')}
              </div>
              <span className="text-xs text-slate-500">{order.items.length}</span>
            </div>
            <ul className="divide-y divide-slate-100">
              {order.items.map((item, idx) => (
                <li key={idx} className="flex items-center justify-between px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.flavor}</p>
                  </div>
                  <div className="text-right text-sm text-slate-700">
                    <p>
                      {t('quantity')}: {item.quantity}
                    </p>
                    <p className="font-semibold text-primary-600">{formatCurrency(item.price * item.quantity)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t('statusProgress')}</p>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                {order.status === 'delivered' ? <CheckCircle /> : <Truck />}
              </div>
              <div className="flex-1 text-sm text-slate-700">
                <p className="font-semibold text-slate-900">{t(order.status)}</p>
                <p className="text-xs text-slate-500">{t('stepThrough')}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {nextStatus ? (
                <Button
                  onClick={() => onAdvance(nextStatus)}
                  loading={isUpdating}
                  icon={<Truck className="h-4 w-4" />}
                >
                  {t('nextStep')}: {t(nextStatus)}
                </Button>
              ) : (
                <Button variant="outline" disabled>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  {t('delivered')}
                </Button>
              )}
              <Button variant="ghost" onClick={onClose}>
                {t('close')}
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
