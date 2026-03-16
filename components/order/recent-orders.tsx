import React, { useMemo } from 'react';
import { FlatList, View } from 'react-native';
import OrderCard, { Order } from '@/components/order/order-card';
import { ThemedText } from '@/components/themed-text';
import { VStack } from '@/components//ui/vstack';
import { HStack } from '@/components/ui/hstack';
import TouchableOpacityLink from "@/components/ui/touchableopacitylink";
import { Surface } from '@/components/ui/surface';
import { useRouter } from 'expo-router';
import { NoData } from '@/components/ui/no-data';

type Props = {
  orders: Order[];
  onPress?: (order: Order) => void;
};

function RecentOrders({ orders, onPress }: Props) {
  const router = useRouter();

  const recent = useMemo(() => {
    const now = new Date();
    const sevenDaysAgo = new Date(now);
    sevenDaysAgo.setDate(now.getDate() - 7);

    return orders.filter(o => {
      const d = new Date(o.date);
      return d >= sevenDaysAgo && d <= now;
    }).sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }, [orders]);

  const onViewAll = () => {
    router.push("/(orders)/orders-list")
  }

  return (
    <Surface className='p-4'>
        <VStack space="md">
            <HStack className='justify-between'>
                <ThemedText type="subtitle">Recent Orders</ThemedText>
                <TouchableOpacityLink badge text="View All" onPress={onViewAll} />
            </HStack>
            <VStack space="md">
                {recent.length === 0 && <NoData message="No Orders found for the last 7 days." />}
                {
                    recent.length > 0 && recent.map(order => (
                        <OrderCard key={order.id} order={order} onPress={onPress} />
                    ))
                }
            </VStack>
        </VStack>
    </Surface>
  );
}

export default RecentOrders;