import type { Order, OrderStatus } from '../../shared/lib/types';
import { extractDonutSales } from '../../shared/lib/utils';

const isSameDay = (date: Date, compare: Date) =>
  date.getFullYear() === compare.getFullYear() &&
  date.getMonth() === compare.getMonth() &&
  date.getDate() === compare.getDate();

const isSameWeek = (date: Date, compare: Date) => {
  const startOfWeek = new Date(compare);
  startOfWeek.setDate(compare.getDate() - compare.getDay());
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  return date >= startOfWeek && date <= endOfWeek;
};

const isSameMonth = (date: Date, compare: Date) =>
  date.getFullYear() === compare.getFullYear() && date.getMonth() === compare.getMonth();

export const calculateSalesBuckets = (orders: Order[]) => {
  const today = new Date();

  const totals = orders.reduce(
    (acc, order) => {
      const created = new Date(order.createdAt);
      if (isSameDay(created, today)) acc.today += order.total;
      if (isSameWeek(created, today)) acc.week += order.total;
      if (isSameMonth(created, today)) acc.month += order.total;
      return acc;
    },
    { today: 0, week: 0, month: 0 },
  );

  return totals;
};

export const calculateStatusCounts = (orders: Order[]) => {
  return orders.reduce<Record<OrderStatus, number>>(
    (acc, order) => {
      acc[order.status] += 1;
      return acc;
    },
    { new: 0, preparing: 0, out_for_delivery: 0, delivered: 0, cancelled: 0 },
  );
};

export const topDonutFlavors = (orders: Order[]) => extractDonutSales(orders).slice(0, 3);
