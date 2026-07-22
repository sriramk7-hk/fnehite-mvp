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
import { formatDateWithTime, groupByDate } from '@/utils/util';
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
                          <Text className="font-bold text-sm">{item.title}</Text>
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

const STATUS_LABEL: Record<string, string> = {
  [TRANSACTION_STATUS.SUCCESS]: 'Completed',
  [TRANSACTION_STATUS.PENDING]: 'Processing',
  [TRANSACTION_STATUS.FAILED]: 'Failed',
  [TRANSACTION_STATUS.CANCELLED]: 'Cancelled',
};

const STATUS_FG: Record<string, string> = {
  [TRANSACTION_STATUS.SUCCESS]: '#16a34a',
  [TRANSACTION_STATUS.PENDING]: '#F59E0B',
  [TRANSACTION_STATUS.FAILED]: ACCENT_COLORS.finhite_red,
  [TRANSACTION_STATUS.CANCELLED]: '#6b7280',
};

const formatTime = (date?: string | Date) => {
  if (!date) return '';
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const buildSubtitle = (item: TransactionRow) => {
  const parts: string[] = [];
  if (item.type) parts.push(item.type);
  const paymentMethod = (item as any).paymentMethod;
  if (paymentMethod) parts.push(paymentMethod);
  const time = formatTime(item.date);
  if (time) parts.push(time);
  return parts.join(' · ');
};

export function GroupedTransactionList({
  items = [],
  onPress,
  onRetryFailed,
  canRetryFailed,
  empty,
}: {
  items?: TransactionRow[];
  onPress?: (item: TransactionRow) => void;
  onRetryFailed?: (item: TransactionRow) => void;
  canRetryFailed?: (item: TransactionRow) => boolean;
  empty?: React.ReactNode;
}) {
  if (!items || items.length === 0) {
    return (
      <View style={{ padding: 20 }}>
        {empty ?? <Text className="text-center text-foreground/60">No transactions</Text>}
      </View>
    );
  }

  const groups = groupByDate(items, (t) => t.date);

  return (
    <VStack space="lg">
      {groups.map((group) => (
        <VStack key={group.key} space="sm">
          <Text style={groupedStyles.groupHeader}>{group.label}</Text>
          <VStack space="sm">
            {group.items.map((item, index) => {
              const icon = statusIcon(item.status);
              const statusKey = item.status ?? TRANSACTION_STATUS.PENDING;
              const statusFg = STATUS_FG[statusKey] ?? '#6b7280';
              const statusLabel = STATUS_LABEL[statusKey] ?? String(statusKey);
              const isFailed = statusKey === TRANSACTION_STATUS.FAILED;

              return (
                <Pressable
                  key={`${item.id}-${index}`}
                  onPress={() => onPress?.(item)}
                >
                  <Surface style={groupedStyles.row}>
                    <HStack className="items-center" space="md">
                      <View style={[groupedStyles.badge, { backgroundColor: icon.color + '22' }]}>
                        {icon.lib === 'MaterialIcons' ? (
                          <MaterialIcons name={icon.name as any} size={20} color={icon.color} />
                        ) : (
                          <MaterialCommunityIcons name={icon.name as any} size={20} color={icon.color} />
                        )}
                      </View>

                      <VStack style={{ flex: 1 }}>
                        <Text style={groupedStyles.title} numberOfLines={2}>
                          {item.title}
                        </Text>
                        {buildSubtitle(item) ? (
                          <Text style={groupedStyles.subtitle}>{buildSubtitle(item)}</Text>
                        ) : null}
                      </VStack>

                      <VStack className="items-end">
                        <Text style={groupedStyles.amount}>
                          {constants.CURRENCY_SYMBOL}
                          {Math.abs(item.amount ?? 0).toLocaleString()}
                        </Text>
                        {isFailed && onRetryFailed && (!canRetryFailed || canRetryFailed(item)) ? (
                          <Pressable
                            onPress={(e: any) => {
                              e?.stopPropagation?.();
                              onRetryFailed(item);
                            }}
                            hitSlop={8}
                          >
                            <Text style={[groupedStyles.statusLabel, { color: statusFg }]}>
                              {statusLabel} · Retry ›
                            </Text>
                          </Pressable>
                        ) : (
                          <Text style={[groupedStyles.statusLabel, { color: statusFg }]}>
                            {statusLabel}
                          </Text>
                        )}
                      </VStack>
                    </HStack>
                  </Surface>
                </Pressable>
              );
            })}
          </VStack>
        </VStack>
      ))}
    </VStack>
  );
}

const groupedStyles = StyleSheet.create({
  groupHeader: {
    fontSize: 11,
    fontWeight: '600',
    color: '#94A3B8',
    letterSpacing: 0.5,
    paddingHorizontal: 4,
  },
  row: {
    padding: 12,
    borderRadius: 12,
  },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  amount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
  statusLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
});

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
