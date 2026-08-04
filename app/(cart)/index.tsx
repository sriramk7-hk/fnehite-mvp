import React from 'react';
import { ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { ScreenLayout } from '@/components/ui/screen-layout';
import { ThemedText } from '@/components/themed-text';
import { FINHITE_LIGHT } from '@/constants/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useCartStore } from '@/stores/cart-store';
import { useMembersStore } from '@/stores/membersStore';
import CartItemCard from '@/components/cart/cart-item-card';
import EmptyCart from '@/components/cart/empty-cart';
import { CART_COPY, CART_MODE } from '@/constants/cart';
import constants from '@/constants/constants';

/**
 * Cart list screen. Displays the current items, running total, and a CTA
 * to proceed to checkout. Empty state has no CTA so users cannot get
 * stuck at a broken screen.
 */
export default function CartIndex() {
    const router = useRouter();
    const items = useCartStore((s) => s.items);
    const mode = useCartStore((s) => s.mode);
    const investorId = useCartStore((s) => s.investorId);
    const removeItem = useCartStore((s) => s.removeItem);
    const clear = useCartStore((s) => s.clear);
    const membersList = useMembersStore((s) => s.membersList);
    const currentMember = useMembersStore((s) => s.currentMember);
    const cartMember =
        (investorId
            ? membersList.find((m) => m.id === investorId) ??
              (currentMember?.id === investorId ? currentMember : null)
            : null);
    const cartMemberName = cartMember?.name || CART_COPY.MEMBER_UNKNOWN;

    const total = items.reduce((sum, it) => sum + (Number(it.amount) || 0), 0);
    const isEmpty = items.length === 0;

    return (
        <ScreenLayout className="pb-24">
            <VStack space="lg">
                <HStack className="justify-between items-center">
                    <Pressable onPress={() => router.back()} hitSlop={12}>
                        <MaterialCommunityIcons name="arrow-left" size={22} color={FINHITE_LIGHT.ink} />
                    </Pressable>
                        <ThemedText type="subtitle">Cart</ThemedText>
                        {!isEmpty ? (
                            <Pressable onPress={clear} hitSlop={12}>
                                <Text style={styles.clearLink}>Clear</Text>
                            </Pressable>
                        ) : (
                            <VStack style={{ width: 22 }} />
                        )}
                    </HStack>

                    {isEmpty ? (
                        <EmptyCart />
                    ) : (
                        <VStack space="md">
                            <HStack space="sm" className="items-center">
                                <Text style={styles.modeChip}>
                                    {mode === CART_MODE.SIP ? 'SIP Cart' : 'Lumpsum Cart'}
                                </Text>
                                <Text style={styles.memberChip}>
                                    {CART_COPY.MEMBER_LABEL}: {cartMemberName}
                                </Text>
                            </HStack>

                            <ScrollView showsVerticalScrollIndicator={false}>
                                {items.map((it) => (
                                    <CartItemCard
                                        key={it.itemId}
                                        item={it}
                                        onRemove={removeItem}
                                    />
                                ))}
                            </ScrollView>

                            <HStack className="justify-between items-center" style={styles.totalRow}>
                                <Text style={styles.totalLabel}>
                                    {mode === CART_MODE.SIP ? 'Total per installment' : 'Total'}
                                </Text>
                                <Text style={styles.totalValue}>
                                    {constants.CURRENCY_SYMBOL}
                                    {total.toFixed(2)}
                                </Text>
                            </HStack>

                            <Button
                                onPress={() => router.push('/(cart)/checkout' as any)}
                                style={styles.cta}
                            >
                                <ButtonText>{CART_COPY.CHECKOUT_CTA}</ButtonText>
                            </Button>
                        </VStack>
                    )}
            </VStack>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    clearLink: {
        color: FINHITE_LIGHT.danger,
        fontSize: 14,
        fontWeight: '600'
    },
    modeChip: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        backgroundColor: FINHITE_LIGHT.primarySoft,
        color: FINHITE_LIGHT.primary,
        fontSize: 12,
        fontWeight: '700'
    },
    memberChip: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        backgroundColor: FINHITE_LIGHT.coralSoft,
        color: FINHITE_LIGHT.coral,
        fontSize: 12,
        fontWeight: '700'
    },
    totalRow: {
        paddingHorizontal: 4,
        paddingTop: 8
    },
    totalLabel: {
        fontSize: 14,
        color: FINHITE_LIGHT.ink2
    },
    totalValue: {
        fontSize: 18,
        fontWeight: '700',
        color: FINHITE_LIGHT.ink
    },
    cta: {
        borderRadius: 32,
        marginTop: 12
    }
});
