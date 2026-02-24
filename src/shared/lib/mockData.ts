import type { Order } from './types';

const today = new Date();
const daysAgo = (days: number) => {
  const d = new Date();
  d.setDate(today.getDate() - days);
  return d.toISOString();
};

const buildTotal = (items: Order['items']) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const initialOrders: Order[] = [
  {
    id: 'ORD-1041',
    customerName: 'Lina El-Masry',
    createdAt: daysAgo(0.2),
    status: 'new',
    items: [
      { name: 'Glazed Classic', flavor: 'glazed', quantity: 2, price: 3.5 },
      { name: 'Pistachio Delight', flavor: 'pistachio', quantity: 1, price: 4.5 },
    ],
    paymentMethod: 'cash_on_delivery',
    total: 0,
  },
  {
    id: 'ORD-1039',
    customerName: 'Omar Haddad',
    createdAt: daysAgo(1),
    status: 'preparing',
    items: [
      { name: 'Chocolate Dream', flavor: 'chocolate', quantity: 3, price: 3.8 },
      { name: 'Cinnamon Twist', flavor: 'cinnamon', quantity: 2, price: 3.2 },
    ],
    paymentMethod: 'cash_on_delivery',
    total: 0,
  },
  {
    id: 'ORD-1035',
    customerName: 'Maya Fares',
    createdAt: daysAgo(2),
    status: 'out_for_delivery',
    items: [
      { name: 'Strawberry Frost', flavor: 'strawberry', quantity: 4, price: 3.6 },
      { name: 'Vanilla Bean', flavor: 'vanilla', quantity: 1, price: 3.1 },
    ],
    paymentMethod: 'cash_on_delivery',
    total: 0,
  },
  {
    id: 'ORD-1032',
    customerName: 'Hassan Kamel',
    createdAt: daysAgo(3),
    status: 'delivered',
    items: [
      { name: 'Maple Bacon', flavor: 'maple', quantity: 2, price: 4.2 },
      { name: 'Chocolate Dream', flavor: 'chocolate', quantity: 1, price: 3.8 },
    ],
    paymentMethod: 'cash_on_delivery',
    total: 0,
  },
  {
    id: 'ORD-1030',
    customerName: 'Sara Mansour',
    createdAt: daysAgo(4),
    status: 'delivered',
    items: [
      { name: 'Lotus Crunch', flavor: 'lotus', quantity: 3, price: 4.1 },
      { name: 'Glazed Classic', flavor: 'glazed', quantity: 2, price: 3.5 },
    ],
    paymentMethod: 'cash_on_delivery',
    total: 0,
  },
  {
    id: 'ORD-1026',
    customerName: 'Rami Saad',
    createdAt: daysAgo(7),
    status: 'preparing',
    items: [
      { name: 'Coconut Snow', flavor: 'coconut', quantity: 2, price: 3.7 },
      { name: 'Chocolate Dream', flavor: 'chocolate', quantity: 2, price: 3.8 },
    ],
    paymentMethod: 'cash_on_delivery',
    total: 0,
  },
  {
    id: 'ORD-1022',
    customerName: 'Laila Farouk',
    createdAt: daysAgo(12),
    status: 'out_for_delivery',
    items: [
      { name: 'Pistachio Delight', flavor: 'pistachio', quantity: 1, price: 4.5 },
      { name: 'Glazed Classic', flavor: 'glazed', quantity: 1, price: 3.5 },
    ],
    paymentMethod: 'cash_on_delivery',
    total: 0,
  },
  {
    id: 'ORD-1018',
    customerName: 'Nour Fouad',
    createdAt: daysAgo(20),
    status: 'cancelled',
    items: [
      { name: 'Berry Mix', flavor: 'berry', quantity: 2, price: 3.9 },
      { name: 'Vanilla Bean', flavor: 'vanilla', quantity: 1, price: 3.1 },
    ],
    paymentMethod: 'cash_on_delivery',
    total: 0,
  },
];

export const hydrateOrders = () =>
  initialOrders.map((order) => ({
    ...order,
    total: order.total && order.total > 0 ? order.total : buildTotal(order.items),
  }));
