import clsx, { type ClassValue } from 'clsx';
import type { Order } from './types';

export const cn = (...inputs: ClassValue[]) => clsx(inputs);

export const formatCurrency = (value: number) =>
  value.toLocaleString(undefined, {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  });

export const formatDateTime = (value: string) => {
  const date = new Date(value);
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
};

export const sumOrderTotals = (orders: Order[]) =>
  orders.reduce((sum, order) => sum + order.total, 0);

export const extractDonutSales = (orders: Order[]) => {
  const map = new Map<string, number>();
  orders.forEach((order) => {
    order.items.forEach((item) => {
      map.set(item.flavor, (map.get(item.flavor) ?? 0) + item.quantity);
    });
  });
  return Array.from(map.entries())
    .map(([flavor, quantity]) => ({ flavor, quantity }))
    .sort((a, b) => b.quantity - a.quantity);
};
