import React from 'react';
import { View, StyleSheet } from 'react-native';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import { Surface } from '@/components/ui/surface';
import constants from '@/constants/constants';
import { formatWithCommas } from '@/utils/util';

const TILE_COLORS = [
  { bg: '#fef3c7', fg: '#d97706' },
  { bg: '#dbeafe', fg: '#2563eb' },
  { bg: '#dcfce7', fg: '#16a34a' },
  { bg: '#fce7f3', fg: '#db2777' },
  { bg: '#ede9fe', fg: '#7c3aed' },
];
function hashName(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h << 5) - h + name.charCodeAt(i);
  return Math.abs(h);
}
function initials(name: string) {
  const parts = (name || '').trim().split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

type Props = {
  mandateName?: string;
  bankAccountName?: string;
  isActive?: boolean;
  maxAmount?: number;
  startDate?: string;
  endDate?: string;
  onCancel?: () => void;
  isPending?: boolean;
};

export function AutoPayCard({
  mandateName,
  bankAccountName,
  isActive,
  maxAmount = 0,
  startDate,
  endDate,
  onCancel,
  isPending,
}: Props) {
  const color = TILE_COLORS[hashName(bankAccountName || 'x') % TILE_COLORS.length];
  return (
    <Surface className="p-4 mb-3">
      <VStack space="md">
        <HStack space="md" className="items-center">
          <View style={[styles.avatar, { backgroundColor: color.bg }]}>
            <Text style={[styles.avatarText, { color: color.fg }]}>
              {initials(bankAccountName || '')}
            </Text>
          </View>
          <VStack>
            <Text style={styles.name}>{mandateName || 'AutoPay'}</Text>
            <Text style={styles.sub}>{bankAccountName}</Text>
          </VStack>
        </HStack>

        <View style={styles.statusPill}>
          <View style={[styles.dot, { backgroundColor: isActive ? '#059669' : '#94a3b8' }]} />
          <Text style={[styles.statusText, { color: isActive ? '#059669' : '#64748b' }]}>
            {isActive ? 'ACTIVE' : 'INACTIVE'}
          </Text>
        </View>

        <VStack space="xs">
          <Text style={styles.fieldLabel}>Max Amount</Text>
          <Text style={styles.fieldValue}>
            {constants.CURRENCY_SYMBOL}
            {formatWithCommas(maxAmount)}
          </Text>
        </VStack>

        <HStack space="lg">
          <VStack space="xs" className="flex-1">
            <Text style={styles.fieldLabel}>Start Date</Text>
            <Text style={styles.fieldValue}>{startDate || '—'}</Text>
          </VStack>
          <VStack space="xs" className="flex-1">
            <Text style={styles.fieldLabel}>End Date</Text>
            <Text style={styles.fieldValue}>{endDate || '—'}</Text>
          </VStack>
        </HStack>

        {onCancel ? (
          <Button
            onPress={onCancel}
            isDisabled={isPending}
            className="self-start rounded-lg bg-red-300"
          >
            {isPending && <ButtonSpinner color="#fff" />}
            <ButtonText className="text-red-700 font-bold">Cancel AutoPay</ButtonText>
          </Button>
        ) : null}
      </VStack>
    </Surface>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 14, fontWeight: '700' },
  name: { fontSize: 16, fontWeight: '700', color: '#0f172a' },
  sub: { fontSize: 12, color: '#64748b', letterSpacing: 0.5 },
  statusPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#dcfce7',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  dot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  statusText: { fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  fieldLabel: { fontSize: 12, color: '#64748b' },
  fieldValue: { fontSize: 15, fontWeight: '700', color: '#0f172a' },
});
