import React, { useState } from 'react';
import { StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useMutation } from '@tanstack/react-query';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Surface } from '@/components/ui/surface';
import { ScreenLayout } from '@/components/ui/screen-layout';
import { ThemedText } from '@/components/themed-text';
import { FINHITE_LIGHT } from '@/constants/theme';
import SwipeToConfirm from '@/components/ui/swipe-to-confirm';
import SuccessModal from '@/components/ui/success-modal';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useCartStore, type CartLumpsumItem, type CartSIPItem } from '@/stores/cart-store';
import { useMembersStore } from '@/stores/membersStore';
import { createCartLumpsumOrder, createCartSIPOrder } from '@/api/cart';
import { useMessage } from '@/context/MessageContext';
import { CART_COPY, CART_MODE } from '@/constants/cart';
import CartItemCard from '@/components/cart/cart-item-card';
import constants from '@/constants/constants';
import { formatCartFailures } from '@/utils/cart-errors';

/**
 * Cart checkout screen. Mirrors the swipe-to-confirm pattern used by
 * `components/transaction/confirm-transaction.tsx`. On lumpsum success,
 * routes into the existing `/(payments)/confirm-payment` flow using the
 * `uniqueBundleOrderId` returned by the server (the CART_ prefix is
 * recognised by the shared payment pipeline). On SIP success, clears
 * the cart and returns home — no payment step because mandates are
 * pre-authorized.
 */
export default function CartCheckout() {
    const router = useRouter();
    const { showMessage } = useMessage();
    const items = useCartStore((s) => s.items);
    const mode = useCartStore((s) => s.mode);
    const investorId = useCartStore((s) => s.investorId);
    const clear = useCartStore((s) => s.clear);
    const membersList = useMembersStore((s) => s.membersList);
    const currentMember = useMembersStore((s) => s.currentMember);
    const cartMember =
        (investorId
            ? membersList.find((m) => m.id === investorId) ??
              (currentMember?.id === investorId ? currentMember : null)
            : null);
    const cartMemberName = cartMember?.name || CART_COPY.MEMBER_UNKNOWN;

    const [loading, setLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const total = items.reduce((sum, it) => sum + (Number(it.amount) || 0), 0);

    const lumpsumMutation = useMutation({
        mutationFn: createCartLumpsumOrder,
        onSuccess: (data) => {
            setShowSuccess(data.successCount > 0);
            setLoading(false);
            const failed = data.failedItems?.length ?? 0;
            if (failed > 0) {
                showMessage({
                    message: `${data.successCount} succeeded, ${failed} failed.\n${formatCartFailures(data.failedItems)}`,
                    type: data.successCount > 0 ? 'info' : 'error'
                });
            }
            if (data.successCount > 0) {
                clear();
                router.replace({
                    pathname: '/(payments)/confirm-payment',
                    params: {
                        orderId: data.uniqueBundleOrderId,
                        investmentType: 'CART_LUMPSUM'
                    }
                });
            }
        },
        onError: (err: any) => {
            setLoading(false);
            showMessage({ message: err?.message || 'Cart checkout failed', type: 'error' });
        }
    });

    const sipMutation = useMutation({
        mutationFn: createCartSIPOrder,
        onSuccess: (data) => {
            setShowSuccess(data.successCount > 0);
            setLoading(false);
            const failed = data.failedItems?.length ?? 0;
            if (failed > 0) {
                showMessage({
                    message: `${data.successCount} SIPs registered, ${failed} failed.\n${formatCartFailures(data.failedItems)}`,
                    type: data.successCount > 0 ? 'info' : 'error'
                });
            } else if (data.successCount > 0) {
                showMessage({ message: 'SIPs registered successfully', type: 'success' });
            }
            if (data.successCount > 0) {
                clear();
                router.dismissAll();
            }
        },
        onError: (err: any) => {
            setLoading(false);
            showMessage({ message: err?.message || 'Cart SIP checkout failed', type: 'error' });
        }
    });

    const handleConfirm = () => {
        if (!investorId || items.length === 0) return;
        setLoading(true);
        if (mode === CART_MODE.LUMPSUM) {
            lumpsumMutation.mutate({
                investorId,
                items: items as CartLumpsumItem[]
            });
        } else if (mode === CART_MODE.SIP) {
            sipMutation.mutate({
                investorId,
                items: items as CartSIPItem[]
            });
        } else {
            setLoading(false);
        }
    };

    return (
        <ScreenLayout className="pb-24">
            <VStack space="lg">
                <HStack className="justify-between items-center">
                    <Pressable onPress={() => router.back()} hitSlop={12}>
                        <MaterialCommunityIcons name="arrow-left" size={22} color={FINHITE_LIGHT.ink} />
                    </Pressable>
                        <ThemedText type="subtitle">Review & Confirm</ThemedText>
                        <VStack style={{ width: 22 }} />
                    </HStack>

                    <Surface style={styles.summary}>
                        <VStack space="md">
                            <HStack className="justify-between items-center">
                                <ThemedText type="subtitle">Order summary</ThemedText>
                                <Text style={styles.memberChip}>
                                    {CART_COPY.MEMBER_LABEL}: {cartMemberName}
                                </Text>
                            </HStack>
                            <ScrollView showsVerticalScrollIndicator={false}>
                                {items.map((it) => (
                                    <CartItemCard
                                        key={it.itemId}
                                        item={it}
                                        onRemove={() => {
                                            /* removal disabled at checkout — go back to edit */
                                        }}
                                    />
                                ))}
                            </ScrollView>

                            <HStack className="justify-between" style={styles.totalRow}>
                                <Text style={styles.totalLabel}>
                                    {mode === CART_MODE.SIP ? 'Total per installment' : 'Total'}
                                </Text>
                                <Text style={styles.totalValue}>
                                    {constants.CURRENCY_SYMBOL}
                                    {total.toFixed(2)}
                                </Text>
                            </HStack>
                        </VStack>
                    </Surface>

                    <SwipeToConfirm
                        loading={loading}
                        confirmed={loading ? loading : showSuccess}
                        onConfirm={handleConfirm}
                    />

                    <SuccessModal
                        loading={loading}
                        visible={showSuccess}
                        durationSeconds={2}
                        message="Cart submitted"
                        onDismiss={() => setShowSuccess(false)}
                    />
            </VStack>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    summary: {
        padding: 16
    },
    totalRow: {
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
    memberChip: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        backgroundColor: FINHITE_LIGHT.coralSoft,
        color: FINHITE_LIGHT.coral,
        fontSize: 12,
        fontWeight: '700'
    }
});
