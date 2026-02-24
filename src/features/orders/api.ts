import { hydrateOrders } from '../../shared/lib/mockData';
import type { Order, OrderStatus } from '../../shared/lib/types';

let orders = hydrateOrders();

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchOrders = async (): Promise<Order[]> => {
  await delay();
  return structuredClone(orders);
};

export const updateOrderStatus = async (id: string, status: OrderStatus): Promise<Order> => {
  await delay();
  const index = orders.findIndex((order) => order.id === id);
  if (index === -1) throw new Error('Order not found');
  orders[index] = { ...orders[index], status };
  return structuredClone(orders[index]);
};
