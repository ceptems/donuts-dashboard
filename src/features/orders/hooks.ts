import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchOrders, updateOrderStatus } from './api';
import type { OrderStatus } from '../../shared/lib/types';

export const useOrders = () =>
  useQuery({
    queryKey: ['orders'],
    queryFn: fetchOrders,
  });

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      updateOrderStatus(id, status),
    onSuccess: (updated) => {
      queryClient.setQueryData<Awaited<ReturnType<typeof fetchOrders>>>(
        ['orders'],
        (previous) => {
          const list = previous ?? [];
          return list.map((order) => (order.id === updated.id ? updated : order));
        },
      );
    },
  });
};
