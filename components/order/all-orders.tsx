import React from 'react';
import OrderCard, { Order, PendingOrder, PendingOrderCard } from './order-card';
import { ThemedText } from '@/components/themed-text';
import { VStack } from '../ui/vstack';
import { Surface } from '../ui/surface';
import { NoData } from '../ui/no-data';

type Props = {
  orders: Order[];
  onPress?: (order: Order) => void;
};

export default function AllOrders({ orders, onPress }: Props) {
  const sorted = [...orders].sort((a, b) => +new Date(b.date) - +new Date(a.date));

  return (
    <VStack space="md">
      <VStack space="md">
            {sorted.length === 0 && <NoData message="No Orders found for the last 7 days." />}
            {
                sorted.length > 0 && sorted.map(order => (
                    <OrderCard key={order.id} order={order} onPress={onPress} />
                ))
            }
      </VStack>
    </VStack>
  );
}


type PendingProps = {
  orders: PendingOrder[];
  onPress?: (order: PendingOrder) => void;
};

export function AllPendingOrders({ orders, onPress }: PendingProps) {
  const sorted = [...orders].sort((a, b) => +new Date(b.date) - +new Date(a.date));

  return (
    <VStack space="md">
      <VStack space="md">
            {sorted.length === 0 && <NoData message="No Orders found for the last 7 days." />}
            {
                sorted.length > 0 && sorted.map(order => (
                    <PendingOrderCard key={order.id} order={order} onPress={onPress} />
                ))
            }
      </VStack>
    </VStack>
  );
}
