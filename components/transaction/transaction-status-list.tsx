import React from 'react';
import { FlatList, View, StyleSheet, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Surface } from '@/components/ui/surface';
import { MaterialIcons, MaterialCommunityIcons, Entypo } from '@expo/vector-icons';
import { ACCENT_COLORS } from '@/constants/theme';

export type TransactionStatus = 'completed' | 'failed' | 'pending';

export type TransactionRow = {
  id: string | number;
  title: string;
  subtitle?: string;
  type?: string; // SIP, MF, Buy, Sell
  amount?: number;
  currency?: string;
  date?: string;
  status?: TransactionStatus;
};

type Props = {
  items?: TransactionRow[];
  onPress?: (item: TransactionRow) => void;
  empty?: React.ReactNode;
};

const statusIcon = (status?: TransactionStatus) => {
  switch (status) {
    case 'completed':
      return { name: 'check-circle', color: ACCENT_COLORS.finhite_green, lib: 'MaterialIcons' };
    case 'failed':
      return { name: 'close-circle', color: '#F43F5E', lib: 'MaterialCommunityIcons' };
    case 'pending':
    default:
      return { name: 'timer-sand', color: '#F59E0B', lib: 'MaterialCommunityIcons' };
  }
};

export default function TransactionStatusList({ items = [], onPress, empty }: Props) {
  if (!items || items.length === 0) {
    return (
      <View style={{ padding: 20 }}>{empty ?? <Text className="text-center text-foreground/60">No transactions</Text>}</View>
    );
  }

  const renderItem = ({ item }: { item: TransactionRow }) => {
    const icon = statusIcon(item.status);
    return (
      <Pressable onPress={() => onPress && onPress(item)}>
        <Surface style={styles.row}>
          <HStack className="items-center" space="lg">
            <View style={[styles.badge, { backgroundColor: icon.color + '22' }]}>
              {icon.lib === 'MaterialIcons' ? (
                <MaterialIcons name={icon.name as any} size={20} color={icon.color} />
              ) : (
                <MaterialCommunityIcons name={icon.name as any} size={20} color={icon.color} />
              )}
            </View>

            <VStack style={{ flex: 1 }}>
              <ThemedText type="subtitle">{item.title}</ThemedText>
              {item.subtitle ? <Text style={styles.subtitle}>{item.subtitle}</Text> : null}
            </VStack>

            <VStack style={{ alignItems: 'flex-end' }}>
              <Text style={styles.amount}>{item.currency ?? '₹'}{(item.amount ?? 0).toFixed(2)}</Text>
              <Text style={styles.date}>{item.date ?? ''}</Text>
            </VStack>
          </HStack>
        </Surface>
      </Pressable>
    );
  };

  return (
    <FlatList
      data={items}
      keyExtractor={(i) => String(i.id)}
      renderItem={renderItem}
      ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      contentContainerStyle={{ paddingVertical: 8 }}
    />
  );
}

const styles = StyleSheet.create({
  row: {
    padding: 12,
    borderRadius: 12,
  },
  badge: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
  },
  date: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 4,
  },
});
