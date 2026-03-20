import React, { useMemo } from 'react';
import { Surface } from '@/components/ui/surface';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { ThemedText } from '@/components/themed-text';
import TouchableOpacityLink from '@/components/ui/touchableopacitylink';
import { NoData } from '@/components/ui/no-data';
import SIPCard, { SIPOrder } from './sip-card';
import { useRouter } from 'expo-router';

type Props = {
  sipOrders: SIPOrder[];
  onPress?: (sipOrder: SIPOrder) => void;
};

function SIPRecentOrders({ sipOrders, onPress }: Props) {
  const router = useRouter();

  const recent = useMemo(() => {
    const now = new Date();
    const sevenDaysAgo = new Date(now);
    sevenDaysAgo.setDate(now.getDate() - 7);
    return sipOrders.filter(o => {
      const d = o.placedAt ? new Date(o.placedAt) : null;
      return d && d >= sevenDaysAgo && d <= now;
    });
  }, [sipOrders]);

  const onViewAll = () => {
    router.push('/(orders)/(sip)/sip-list');
  };

  return (
    <Surface className="p-4">
      <VStack space="md">
        <HStack className="justify-between">
          <ThemedText type="subtitle">Recent SIPs</ThemedText>
          <TouchableOpacityLink badge text="View All" onPress={onViewAll} />
        </HStack>
        <VStack space="md">
          {recent.length === 0 && <NoData message="No SIPs found for the last 7 days." />}
          {recent.length > 0 && recent.map((sip, idx) => (
            <SIPCard key={idx} sipOrder={sip} onPress={onPress} />
          ))}
        </VStack>
      </VStack>
    </Surface>
  );
}

export default SIPRecentOrders;
