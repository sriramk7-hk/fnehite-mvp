import React from 'react';
import OrderCard, { Order } from './order-card';
import { ThemedText } from '@/components/themed-text';
import { VStack } from '../ui/vstack';
import { Surface } from '../ui/surface';

type Props = {
  orders: Order[];
  onPress?: (order: Order) => void;
};

export default function AllOrders({ orders, onPress }: Props) {
  const sorted = [...orders].sort((a, b) => +new Date(b.date) - +new Date(a.date));

  if (!sorted.length) {
    return <ThemedText type="small">No orders available.</ThemedText>;
  }

  return (
    <Surface className='p-4'>
      <VStack space="md">
        <VStack space="md">
              {
                  sorted.length > 0 && sorted.map(order => (
                      <OrderCard key={order.id} order={order} onPress={onPress} />
                  ))
              }
        </VStack>
      </VStack>
    </Surface>
  );
}
