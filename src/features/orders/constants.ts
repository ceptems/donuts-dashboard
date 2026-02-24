import type { OrderStatus } from '../../shared/lib/types';

export const ORDER_STATUSES: OrderStatus[] = [
  'new',
  'preparing',
  'out_for_delivery',
  'delivered',
  'cancelled',
];

export const STATUS_FLOW: Record<OrderStatus, OrderStatus | null> = {
  new: 'preparing',
  preparing: 'out_for_delivery',
  out_for_delivery: 'delivered',
  delivered: null,
  cancelled: null,
};

export const STATUS_TONE: Record<OrderStatus, 'gray' | 'blue' | 'orange' | 'green' | 'red'> = {
  new: 'gray',
  preparing: 'orange',
  out_for_delivery: 'blue',
  delivered: 'green',
  cancelled: 'red',
};
