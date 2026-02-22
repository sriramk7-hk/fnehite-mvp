import React from 'react';
import { FlatList, View, StyleSheet, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Surface } from '@/components/ui/surface';
import { MaterialIcons, MaterialCommunityIcons, Entypo } from '@expo/vector-icons';
import { ACCENT_COLORS } from '@/constants/theme';
import TouchableOpacityLink from "@/components/ui/touchableopacitylink";
import { formatDateWithTime } from '@/utils/util';
import constants from '@/constants/constants';
import { NoData } from "@/components/ui/no-data";

export type TransactionStatus = 'completed' | 'failed' | 'pending';

export type TransactionRow = {
  id: string | number;
  title: string;
  subtitle?: string;
  type?: string; // SIP, MF, Buy, Sell
  amount?: number;
  currency?: string;
  date?: string | Date;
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
              <Text style={styles.amount}>{item.currency ?? constants.CURRENCY_SYMBOL}{(item.amount ?? 0).toFixed(2)}</Text>
              <Text style={styles.date}>{formatDateWithTime(item.date)}</Text>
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

export function RecentTransactions({  last7Days = [], onViewAll }: { last7Days?: TransactionRow[]; onViewAll: () => void }) {

  return (
    <View>
      <VStack space="md">
        <HStack className="justify-between items-center">
          <Text className="text-xl font-semibold">Latest Transaction</Text>
          <TouchableOpacityLink badge text="View All" onPress={onViewAll} />
        </HStack>
        {last7Days.length === 0 ? (
          <NoData message="No transactions found for the last 7 days." />
        ) : (
          <FlatList
            data={last7Days}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }: { item: TransactionRow }) => {
              const icon = statusIcon(item.status);
              const isAmountPositive = (item.amount ?? 0) >= 0;
              return (
                <Surface style={styles.recentTransactionRow}>
                  <HStack className="justify-between items-center">
                    <HStack space="md" className="w-3/4">
                      <View style={[styles.badge, { backgroundColor: icon.color + '22' }]}>
                        {icon.lib === 'MaterialIcons' ? (
                          <MaterialIcons name={icon.name as any} size={20} color={icon.color} />
                        ) : (
                          <MaterialCommunityIcons name={icon.name as any} size={20} color={icon.color} />
                        )}
                      </View>
                      <VStack>
                        <Text className="font-bold text-lg" style={{ fontWeight: "bold", fontSize: 16 }}>{item.title}</Text>
                        <Text className="text-sm">{formatDateWithTime(item.date)}</Text>
                      </VStack>
                    </HStack>
                    <VStack className="w-1/4 items-end">
                      <Text className="font-bold text-lg" style={{ color: isAmountPositive ? "#4ade80" : "#f87171" }}>
                        {isAmountPositive ? "+" : "-"}${Math.abs(item.amount ?? 0).toLocaleString()}
                      </Text>
                    </VStack>
                  </HStack>
                </Surface>
              )
            }}
          />
        )}
      </VStack>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    padding: 12,
    borderRadius: 12,
  },
  recentTransactionRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    borderRadius: 18,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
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
