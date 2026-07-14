import React from 'react';
import { StyleSheet, Pressable } from 'react-native';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Surface } from '@/components/ui/surface';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import constants from '@/constants/constants';
import { CART_MODE, CART_ITEM_TYPE } from '@/constants/cart';
import type { CartItem } from '@/stores/cart-store';

type Props = {
    item: CartItem;
    onRemove: (itemId: string) => void;
};

/**
 * Row card for a single cart item. Shows fund/bundle name, amount and,
 * for SIP items, the frequency + installments + mandate. Provides an
 * inline remove action.
 */
export default function CartItemCard({ item, onRemove }: Props) {
    const isSIP = item.mode === CART_MODE.SIP;
    const isBundle = item.type === CART_ITEM_TYPE.BUNDLE;

    return (
        <Surface style={styles.card}>
            <HStack className="justify-between items-start">
                <VStack className="flex-1 pr-3" space="xs">
                    <HStack space="sm" className="items-center">
                        {isBundle && (
                            <MaterialCommunityIcons name="package-variant" size={16} color="#2563eb" />
                        )}
                        <Text style={styles.title} numberOfLines={2}>
                            {item.displayName}
                        </Text>
                    </HStack>

                    {isSIP && (
                        <VStack space="xs">
                            <Text style={styles.meta}>
                                {(item as any).frequency} · {(item as any).totalInstallments} installments
                            </Text>
                            {(item as any).mandateName && (
                                <Text style={styles.meta}>Mandate: {(item as any).mandateName}</Text>
                            )}
                        </VStack>
                    )}
                </VStack>

                <VStack className="items-end" space="xs">
                    <Text style={styles.amount}>
                        {constants.CURRENCY_SYMBOL}
                        {item.amount.toFixed(2)}
                    </Text>
                    <Pressable onPress={() => onRemove(item.itemId)} hitSlop={8}>
                        <MaterialCommunityIcons name="trash-can-outline" size={20} color="#ef4444" />
                    </Pressable>
                </VStack>
            </HStack>
        </Surface>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 16,
        marginBottom: 8
    },
    title: {
        fontSize: 14,
        fontWeight: '600',
        color: '#0f172a',
        flexShrink: 1
    },
    meta: {
        fontSize: 12,
        color: '#64748b'
    },
    amount: {
        fontSize: 15,
        fontWeight: '700',
        color: '#0f172a'
    }
});
