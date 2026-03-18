
import React from 'react';
import { Surface } from '@/components/ui/surface';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { ThemedText } from '@/components/themed-text';
import { Text } from '@/components/ui/text';
import { View, StyleSheet } from 'react-native';
import { ACCENT_COLORS } from '@/constants/theme';

export default function MandateCard({
  mandateName,
  bankAccountId,
  bankAccountName,
  isActive,
  maxAmount,
  status,
  startDate,
  endDate,
}: {
  mandateType: string;
  mandateName?: string;
  bankAccountId: string;
  bankAccountName: string;
  isActive?: boolean;
  maxAmount: number;
  status?: string;
  startDate?: string;
  endDate?: string;
}) {

  const badgeColor = isActive ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red;
  const badgeText = isActive ? 'ACTIVE' : 'INACTIVE';

  return (
    <Surface className="p-4 mb-2" style={{ borderColor: badgeColor, borderWidth: 1, position: 'relative' }}>
      <VStack space="xs">
        <View style={{ backgroundColor: badgeColor, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>
          <Text className="text-xs text-white" style={{ fontWeight: 'bold' }}>{badgeText}</Text>
        </View>
        {mandateName && (
          <HStack className="items-center justify-between">
            <Text className="text-sm text-typography-500">Name</Text>
            <Text className="text-base">{mandateName}</Text>
          </HStack>
        )}
        <HStack className="items-center justify-between">
          <Text className="text-sm text-typography-500">Bank Account</Text>
          <Text className="text-base">{bankAccountName}</Text>
        </HStack>
        <HStack className="items-center justify-between">
          <Text className="text-sm text-typography-500">Max Amount</Text>
          <Text className="text-base">{maxAmount}</Text>
        </HStack>
        {status && (
          <HStack className="items-center justify-between">
            <Text className="text-sm text-typography-500">Status</Text>
            <Text className="text-base">{status}</Text>
          </HStack>
        )}
        {startDate && (
          <HStack className="items-center justify-between">
            <Text className="text-sm text-typography-500">Start Date</Text>
            <Text className="text-base">{startDate}</Text>
          </HStack>
        )}
        {endDate && (
          <HStack className="items-center justify-between">
            <Text className="text-sm text-typography-500">End Date</Text>
            <Text className="text-base">{endDate}</Text>
          </HStack>
        )}
      </VStack>
    </Surface>
  );
}

const styles = StyleSheet.create({
  badgeContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 1,
  },
});
