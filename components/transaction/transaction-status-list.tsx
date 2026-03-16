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
import { TRANSACTION_STATUS } from '@/constants/transaction';

export type TransactionStatus = typeof TRANSACTION_STATUS[keyof typeof TRANSACTION_STATUS];

export type TransactionRow = {
  id: string | number;
  title: string;
  subtitle?: string;
  type?: string; // SIP, MF, Buy, Sell
  amount?: number;
  currency?: string;
  date?: string | Date;
  status?: TransactionStatus;
  isBuy?: boolean; // true for buy, false for sell, undefined for others
};

type Props = {
  items?: TransactionRow[];
  onPress?: (item: TransactionRow) => void;
  empty?: React.ReactNode;
};

const statusIcon = (status?: TransactionStatus) => {
  switch (status) {
    case TRANSACTION_STATUS.SUCCESS:
      return { name: 'check-circle', color: ACCENT_COLORS.finhite_green, lib: 'MaterialIcons' };
    case TRANSACTION_STATUS.FAILED:
      return { name: 'close-circle', color: ACCENT_COLORS.finhite_red, lib: 'MaterialCommunityIcons' };
    case TRANSACTION_STATUS.PENDING:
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

  const RenderList = ({ item }: { item: TransactionRow }) => {
    const icon = statusIcon(item.status);
    const isBuy = item.isBuy || false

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
              <Text className='text-md font-bold'>{item.title}</Text>
              {item.subtitle ? <Text style={styles.subtitle}>{item.subtitle}</Text> : null}
              <Text style={styles.date}>{formatDateWithTime(item.date)}</Text>
            </VStack>

            <VStack className='items-end'>
              <Text className="font-bold text-md" style={{ color: isBuy ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red }}>
                {isBuy ? "+" : "-"}{constants.CURRENCY_SYMBOL}{Math.abs(item.amount ?? 0).toLocaleString()}
              </Text>
            </VStack>
          </HStack>
        </Surface>
      </Pressable>
    );
  };

  return (
    <VStack space="md">
      {
        items.map((item, index) => {

          return (
            <RenderList item={item} key={index} />
          )
        })
      }
    </VStack>
  );
}

export function RecentTransactions({  last7Days = [], onViewAll }: { last7Days?: TransactionRow[]; onViewAll: () => void }) {

  return (
    <Surface className="p-3">
      <VStack space="lg">
        <HStack className="justify-between items-center">
          <Text className="text-xl font-semibold">Latest Transaction</Text>
          <TouchableOpacityLink badge text="View All" onPress={onViewAll} />
        </HStack>
        {last7Days.length === 0 ? (
          <NoData message="No transactions found for the last 7 days." />
        ) : (
          <VStack space="md">
            {
              last7Days.map((item, index) => {
                const icon = statusIcon(item.status);
                const isBuy = item.isBuy || false
                return (
                  <Surface key={index} style={styles.recentTransactionRow}>
                    <HStack className="justify-between items-center w-full">
                      <HStack space="md" className="w-[65%] items-center">
                        <View style={[styles.badge, { backgroundColor: icon.color + '22' }]}>
                          {icon.lib === 'MaterialIcons' ? (
                            <MaterialIcons name={icon.name as any} size={20} color={icon.color} />
                          ) : (
                            <MaterialCommunityIcons name={icon.name as any} size={20} color={icon.color} />
                          )}
                        </View>
                        <VStack>
                          <Text className="font-bold text-md">{item.title}</Text>
                          <Text className="text-sm">{formatDateWithTime(item.date)}</Text>
                        </VStack>
                      </HStack>
                      <VStack className="w-[20%] items-end">
                        <Text className="font-bold text-md" style={{ color: isBuy ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red }}>
                          {isBuy ? "+" : "-"}{constants.CURRENCY_SYMBOL}{Math.abs(item.amount ?? 0).toLocaleString()}
                        </Text>
                      </VStack>
                    </HStack>
                  </Surface>
                )
              })
            }
          </VStack>
        )}
      </VStack>
    </Surface>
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
    borderRadius: 18,
    padding: 12,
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
  },
  amount: {
    fontSize: 14,
    fontWeight: '700',
  },
  date: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});
