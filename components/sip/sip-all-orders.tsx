import React from 'react';
import SIPCard, { SIPOrder } from './sip-card';
import { VStack } from '../ui/vstack';
import { NoData } from '../ui/no-data';

type Props = {
  sipOrders: SIPOrder[];
  onPress?: (sipOrder: SIPOrder) => void;
};

export default function SIPAllOrders({ sipOrders, onPress }: Props) {
  const sorted = [...sipOrders].sort((a, b) => {
    const aDate = a.lastInstallmentDate ? new Date(a.lastInstallmentDate) : new Date(0);
    const bDate = b.lastInstallmentDate ? new Date(b.lastInstallmentDate) : new Date(0);
    return bDate.getTime() - aDate.getTime();
  });

  return (
    <VStack space="md">
      <VStack space="md">
        {sorted.length === 0 && <NoData message="No SIPs found for the last 7 days." />}
        {sorted.length > 0 && sorted.map((sip, idx) => (
          <SIPCard key={idx} sipOrder={sip} onPress={onPress} />
        ))}
      </VStack>
    </VStack>
  );
}
