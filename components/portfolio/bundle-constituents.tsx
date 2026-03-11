import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { Divider } from '@/components/ui/divider';
import { VStack } from '@/components/ui/vstack';
import { Image as UIImage } from '@/components/ui/image';

type Item = {
  isin?: string;
  name?: string;
  amcLogo?: string;
  percentage?: number;
};

type SubCategory = {
  subCategory?: string;
  percentage?: number;
  items?: Item[];
};

type Props = {
  constituents: SubCategory[] | Item[];
  totalAmount?: number;
};

export default function BundleConstituents({ constituents, totalAmount = 0 }: Props) {
  if (!Array.isArray(constituents) || constituents.length === 0) {
    return <Text>No constituents available</Text>;
  }

  // Detect grouped structure by checking for subCategory key
  const isGrouped = !!(constituents as any[])[0]?.subCategory;

  return (
    <VStack space="md">
      {(isGrouped ? (constituents as SubCategory[]) : [{ items: constituents } as SubCategory]).map((group, gi) => (
        <View key={gi} style={styles.groupCard}>
          {group.subCategory ? (
            <View style={styles.groupHeader}>
              <Heading size="sm">{group.subCategory}</Heading>
              <Text style={styles.groupPercent}>{(group.percentage ?? 0).toFixed(0)}%</Text>
            </View>
          ) : null}

          <VStack>
                {(group.items || []).map((f, i) => {
                const pct = (f.percentage ?? 0) / 100;
                const itemAmount = totalAmount * pct;
                    return (
                        <View key={i} style={styles.itemRow}>
                            {f.amcLogo ? (
                                <UIImage source={f.amcLogo} style={styles.logo} resizeMode="cover" />
                            ) : (
                                <View style={styles.fallbackLogo} />
                            )}

                            <View style={styles.itemInfo}>
                                <Text style={styles.itemName}>{f.name}</Text>
                                <Text style={styles.itemSub}>{f.isin || ''}</Text>
                            </View>

                            <View style={styles.itemMeta}>
                                <Text style={styles.amountText}>{itemAmount ? itemAmount.toFixed(2) : '—'}</Text>
                                <Text style={styles.percentText}>{(f.percentage ?? 0)}%</Text>
                            </View>
                        </View>
                    )
                })}
          </VStack>

          {gi < ((isGrouped ? (constituents as SubCategory[]) : [group]).length - 1) && <Divider />}
        </View>
      ))}
    </VStack>
  );
}

const styles = StyleSheet.create({
  groupCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  groupPercent: {
    color: '#6B7280',
    fontWeight: '600',
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: '#fff'
  },
  fallbackLogo: {
    width: 36,
    height: 36,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: '#E6EEF9'
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontWeight: '600',
    fontSize: 14,
    color: '#111827',
  },
  itemMeta: {
    minWidth: 56,
    alignItems: 'flex-end',
  },
  percentText: {
    color: '#6B7280',
    fontSize: 12,
    marginTop: 4
  },
  amountText: {
    color: '#374151',
    fontWeight: '700',
  },
  itemSub: {
    color: '#6B7280',
    fontSize: 12,
    marginTop: 2,
  },
});
