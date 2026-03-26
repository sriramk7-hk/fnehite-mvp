import React, { useMemo } from 'react';
import {  PendingOrderCard, PendingOrder } from '@/components/order/order-card';
import { ThemedText } from '@/components/themed-text';
import { VStack } from '@/components//ui/vstack';
import { HStack } from '@/components/ui/hstack';
import TouchableOpacityLink from "@/components/ui/touchableopacitylink";
import { Surface } from '@/components/ui/surface';
import { useRouter } from 'expo-router';
import { NoData } from '@/components/ui/no-data';


type PendingOrderProps = {
  orders: PendingOrder[];
  onPress?: (order: PendingOrder) => void;
};

export function PendingOrders({ orders, onPress }: PendingOrderProps) {
  const router = useRouter();

  const recent = useMemo(() => {
    const now = new Date();
    const sevenDaysAgo = new Date(now);
    sevenDaysAgo.setDate(now.getDate() - 7);

    return orders.filter(o => {
      if (o.date) {
        const d = new Date(o.date);
        return d >= sevenDaysAgo && d <= now;
      }
    }).sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }, [orders]);

  const onViewAll = () => {
    router.push("/(orders)/pending-orders-list")
  }

  return (
    <Surface className='p-4'>
        <VStack space="md">
            <HStack className='justify-between'>
                <ThemedText type="subtitle">Pending Orders</ThemedText>
                <TouchableOpacityLink badge text="View All" onPress={onViewAll} />
            </HStack>
            <VStack space="md">
                {recent.length === 0 && <NoData message="No Orders found for the last 7 days." />}
                {
                    recent.length > 0 && recent.map(order => (
                        <PendingOrderCard key={order.id} order={order} onPress={onPress} />
                    ))
                }
            </VStack>
        </VStack>
    </Surface>
  );
}