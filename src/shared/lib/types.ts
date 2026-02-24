export type OrderStatus =
  | 'new'
  | 'preparing'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export type OrderItem = {
  name: string;
  flavor: string;
  quantity: number;
  price: number;
};

export type Order = {
  id: string;
  customerName: string;
  createdAt: string;
  total: number;
  status: OrderStatus;
  items: OrderItem[];
  paymentMethod?: 'cash_on_delivery';
};
