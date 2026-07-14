import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';

const TILE_COLORS = [
  { bg: '#fef3c7', fg: '#d97706' }, // amber (CB in mock)
  { bg: '#dbeafe', fg: '#2563eb' },
  { bg: '#dcfce7', fg: '#16a34a' },
  { bg: '#fce7f3', fg: '#db2777' },
  { bg: '#ede9fe', fg: '#7c3aed' },
  { bg: '#fee2e2', fg: '#dc2626' },
];

function hashName(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h << 5) - h + name.charCodeAt(i);
  return Math.abs(h);
}

function initials(name: string) {
  const parts = (name || '').trim().split(/\s+/);
  const a = parts[0]?.[0] || '';
  const b = parts.length > 1 ? parts[parts.length - 1][0] : parts[0]?.[1] || '';
  return (a + b).toUpperCase();
}

function last4(acct?: string) {
  const s = String(acct || '');
  return s.slice(-4);
}

type Props = {
  bankName: string;
  accountNumber?: string;
  isPrimary?: boolean;
  onPress?: () => void;
};

export function BankTile({ bankName, accountNumber, isPrimary, onPress }: Props) {
  const color = TILE_COLORS[hashName(bankName || 'x') % TILE_COLORS.length];
  return (
    <Pressable onPress={onPress} style={styles.tile}>
      <VStack space="md" className="items-center">
        {isPrimary ? (
          <View style={styles.primaryPill}>
            <Text style={styles.primaryText}>Primary</Text>
          </View>
        ) : (
          <View style={styles.pillSpacer} />
        )}
        <View style={[styles.avatar, { backgroundColor: color.bg }]}>
          <Text style={[styles.avatarText, { color: color.fg }]}>{initials(bankName)}</Text>
        </View>
        <Text style={styles.name} numberOfLines={2}>
          {(bankName || 'Unknown Bank').toUpperCase()}
        </Text>
        <Text style={styles.acct}>···· {last4(accountNumber)}</Text>
      </VStack>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  primaryPill: {
    alignSelf: 'flex-end',
    backgroundColor: '#e0e7ff',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  primaryText: {
    color: '#4338ca',
    fontSize: 10,
    fontWeight: '700',
  },
  pillSpacer: {
    height: 20,
    alignSelf: 'flex-end',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '700',
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
  },
  acct: {
    fontSize: 12,
    color: '#64748b',
  },
});
