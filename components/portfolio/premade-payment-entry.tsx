import React, { useMemo, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { FormSkeleton } from '@/components/ui/loader-skeleton';
import { NumPad } from '@/components/ui/numpad';
import { PaymentEntryHeader } from '@/components/payments/payment-entry-header';
import { AmountDisplay } from '@/components/payments/amount-display';
import { PreselectedGoalBanner } from '@/components/goals/preselected-goal-banner';
import { AmountQuickAddChips } from '@/components/payments/amount-quick-add-chips';
import { PaymentEntryFooter } from '@/components/payments/payment-entry-footer';
import BundleConstituents from '@/components/portfolio/bundle-constituents';
import CartModeConflictDrawer from '@/components/cart/cart-mode-conflict-drawer';
import { useOrdersStore, useMembersStore } from '@/stores';
import { useCartStore } from '@/stores/cart-store';
import { useMessage } from '@/context/MessageContext';
import { useAmountInput } from '@/hooks/use-amount-input';
import { getBundledFunds, fundKeys } from '@/api/fund';
import { ORDER_TYPE } from '@/constants/fund';
import {
    CART_MODE,
    CART_ITEM_TYPE,
    CART_COPY,
    type CartAddErrorType,
} from '@/constants/cart';
import { PREMADE_COPY, PREMADE_QUICK_ADD_AMOUNTS } from '@/constants/premade';
import type { PremadeBundle } from '@/types/premade';

type Props = { bundleId: string };

export function PremadePaymentEntry({ bundleId }: Props) {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { showMessage } = useMessage();
    const { amountStr, amount, handleKey, handleAddDelta, reset } = useAmountInput('');
    const [conflict, setConflict] = useState<CartAddErrorType | null>(null);

    const addToCart = useCartStore((s) => s.addItem);
    const clearCart = useCartStore((s) => s.clear);
    const currentMember = useMembersStore((s) => s.currentMember);

    const { data, isLoading, isError, error } = useQuery({
        queryKey: fundKeys.bundle,
        queryFn: getBundledFunds,
    });

    React.useEffect(() => {
        if (isError) {
            showMessage({
                type: 'error',
                message: (error as Error)?.message || 'Failed to load portfolio',
            });
        }
    }, [isError, error, showMessage]);

    const bundle: PremadeBundle | undefined = data?.funds?.find(
        (b) => String(b.id) === String(bundleId)
    );

    const fundCount = useMemo(
        () => (bundle?.bundle || []).reduce((sum, c) => sum + (c.items?.length || 0), 0),
        [bundle]
    );

    const handleAddToCart = () => {
        if (!bundle || !currentMember?.id || amount <= 0) return;
        const result = addToCart(
            {
                itemId: '',
                mode: CART_MODE.LUMPSUM,
                type: CART_ITEM_TYPE.BUNDLE,
                displayName: bundle.name,
                bundleId: String(bundle.id),
                amount,
            },
            String(currentMember.id)
        );
        if (result.ok) {
            showMessage({ message: CART_COPY.ADDED_TOAST, type: 'success' });
            reset();
        } else {
            setConflict(result.reason);
        }
    };

    const handleClearAndRetry = () => {
        clearCart();
        setConflict(null);
        handleAddToCart();
    };

    const handleProceed = () => {
        if (!bundle || amount <= 0) return;
        useOrdersStore.getState().setCurrentOrders([
            {
                investmentType: ORDER_TYPE.PREMADE,
                fund: { id: bundle.id, name: bundle.name },
                bundleConstituents: bundle.bundle,
                premadeId: String(bundle.id),
                amount,
            },
        ]);
        router.push('/(transaction)/confirm-transaction');
    };

    if (isLoading || !bundle) {
        return (
            <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
                <FormSkeleton />
            </View>
        );
    }

    return (
        <View style={styles.screen}>
            <VStack space="md" style={[styles.top, { paddingTop: insets.top + 8 }]}>
                <PaymentEntryHeader
                    title={bundle.name}
                    subtitle={PREMADE_COPY.PAYMENT_HEADER_SUBTITLE(fundCount)}
                />

                <PreselectedGoalBanner />

                <AmountDisplay amount={amountStr} label={PREMADE_COPY.PAYMENT_AMOUNT_LABEL} />
                <AmountQuickAddChips
                    values={[...PREMADE_QUICK_ADD_AMOUNTS]}
                    onAdd={handleAddDelta}
                />
            </VStack>

            <View style={styles.middle}>
                <Text style={styles.sectionHeading}>{PREMADE_COPY.PAYMENT_BREAKDOWN_HEADING}</Text>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.breakdownContent}
                >
                    <BundleConstituents constituents={bundle.bundle} totalAmount={amount} />
                </ScrollView>
            </View>

            <View style={[styles.bottom, { paddingBottom: Math.max(insets.bottom, 12) }]}>
                <NumPad onKey={handleKey} />
                <PaymentEntryFooter
                    onAddToCart={handleAddToCart}
                    onProceed={handleProceed}
                    proceedLabel={PREMADE_COPY.PAYMENT_PROCEED_LABEL}
                    disabled={amount <= 0}
                />
            </View>

            <CartModeConflictDrawer
                reason={conflict}
                onCancel={() => setConflict(null)}
                onClearAndRetry={handleClearAndRetry}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
    top: {
        paddingHorizontal: 16,
    },
    middle: {
        flex: 1,
        marginTop: 8,
        paddingHorizontal: 16,
    },
    sectionHeading: {
        fontSize: 11,
        fontWeight: '700',
        color: '#94a3b8',
        letterSpacing: 1,
        marginBottom: 8,
    },
    breakdownContent: {
        paddingBottom: 12,
    },
    bottom: {
        paddingHorizontal: 12,
    },
});
