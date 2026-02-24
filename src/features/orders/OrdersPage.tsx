import { useMemo, useState } from 'react';
import { RefreshCcw } from 'lucide-react';
import { Input } from '../../shared/components/Input';
import { Select } from '../../shared/components/Select';
import { Button } from '../../shared/components/Button';
import { useTranslation } from '../i18n/LanguageContext';
import { useOrders, useUpdateOrderStatus } from './hooks';
import type { Order, OrderStatus } from '../../shared/lib/types';
import { ORDER_STATUSES, STATUS_FLOW } from './constants';
import { OrdersTable } from './components/OrdersTable';
import { OrderDrawer } from './components/OrderDrawer';

export const OrdersPage = () => {
  const { t, isRTL } = useTranslation();
  const { data: orders = [], isLoading, refetch, isFetching } = useOrders();
  const updateStatus = useUpdateOrderStatus();

  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = useMemo(() => {
    return orders
      .filter((order) => (statusFilter === 'all' ? true : order.status === statusFilter))
      .filter((order) => {
        if (!searchTerm.trim()) return true;
        const term = searchTerm.toLowerCase();
        return (
          order.customerName.toLowerCase().includes(term) || order.id.toLowerCase().includes(term)
        );
      });
  }, [orders, searchTerm, statusFilter]);

  const nextStatus = selectedOrder ? STATUS_FLOW[selectedOrder.status] : null;

  const handleAdvance = (next: OrderStatus) => {
    if (!selectedOrder) return;
    updateStatus.mutate(
      { id: selectedOrder.id, status: next },
      {
        onSuccess: (updated) => setSelectedOrder(updated),
      },
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h2 className="text-xl font-semibold text-slate-900">{t('orders')}</h2>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => refetch()}
            disabled={isFetching}
            icon={<RefreshCcw className="h-4 w-4" />}
          >
            {isFetching ? t('refreshing') : t('refresh')}
          </Button>
        </div>
      </div>

      <div className={`grid gap-3 md:grid-cols-3 ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className="md:col-span-2">
          <Input
            placeholder={t('searchOrders')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-white"
            aria-label={t('searchOrders')}
          />
        </div>
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as OrderStatus | 'all')}
          aria-label={t('filterStatus')}
        >
          <option value="all">{t('allStatuses')}</option>
          {ORDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {t(status)}
            </option>
          ))}
        </Select>
      </div>

      <OrdersTable orders={filteredOrders} onSelect={setSelectedOrder} isRTL={isRTL} />
      {isLoading && <p className="text-sm text-slate-500">Loading...</p>}

      <OrderDrawer
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        nextStatus={nextStatus}
        onAdvance={handleAdvance}
        isUpdating={updateStatus.isPending}
        isRTL={isRTL}
      />
    </div>
  );
};
