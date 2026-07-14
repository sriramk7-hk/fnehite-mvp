import React, { useState, useEffect } from "react";
import { View, StyleSheet, Dimensions, ScrollView } from "react-native";
import { Text } from "@/components/ui/text";
import { Input, InputField } from '@/components/ui/input';
import { Heading } from "@/components/ui/heading";
import { VStack } from "@/components/ui/vstack";
import { Divider } from "@/components/ui/divider";
import BundleConstituents from './bundle-constituents';
import { Button, ButtonText } from '@/components/ui/button';
import { Center } from '@/components/ui/center';
import { useOrdersStore, useMembersStore } from '@/stores';
import { ORDER_TYPE } from '@/constants/fund';
import { router } from "expo-router";
import { HStack } from '@/components/ui/hstack';
import { useCartStore } from '@/stores/cart-store';
import { CART_MODE, CART_ITEM_TYPE, CART_COPY, type CartAddErrorType } from '@/constants/cart';
import CartModeConflictDrawer from '@/components/cart/cart-mode-conflict-drawer';
import { useMessage } from '@/context/MessageContext';

type Props = {
    bundle: any;
    onClose: () => void;
};

const drawerHeight = Dimensions.get('window').height - 32;

export default function BundleDetailDrawer({ bundle, onClose }: Props) {
    const [amount, setAmount] = useState<string>('');
    const [amountNumeric, setAmountNumeric] = useState<number>(0);
    const [conflict, setConflict] = useState<CartAddErrorType | null>(null);
    const constituents = bundle?.bundle || [];
    const { showMessage } = useMessage();
    const addToCart = useCartStore((s) => s.addItem);
    const clearCart = useCartStore((s) => s.clear);
    const currentMember = useMembersStore((s) => s.currentMember);

    const handleAddToCart = () => {
        if (!currentMember?.id || amountNumeric <= 0) return;
        const result = addToCart(
            {
                itemId: '',
                mode: CART_MODE.LUMPSUM,
                type: CART_ITEM_TYPE.BUNDLE,
                displayName: bundle.name || 'Portfolio',
                bundleId: String(bundle.id || ''),
                amount: amountNumeric
            },
            String(currentMember.id)
        );
        if (result.ok) {
            showMessage({ message: CART_COPY.ADDED_TOAST, type: 'success' });
            onClose();
        } else {
            setConflict(result.reason);
        }
    };

    const handleClearAndRetry = () => {
        clearCart();
        setConflict(null);
        handleAddToCart();
    };

    useEffect(() => {
        // initialize current order with bundle (amount will be updated when user types)
        useOrdersStore.getState().setCurrentOrders([{
            investmentType: ORDER_TYPE.PREMADE,
            fund: { id: bundle.id, name: bundle.name },
            bundleConstituents: constituents,
            premadeId: bundle.id || "",
            amount: 0,
        }])
    }, [bundle]);

    const handleAmountChange = (text: string) => {
        // allow only numbers and dot
        const cleaned = text.replace(/[^\d.]/g, '');
        setAmount(cleaned);
        const numeric = Number(cleaned) || 0;
        setAmountNumeric(numeric);
        useOrdersStore.getState().setCurrentOrders([{
            investmentType: ORDER_TYPE.PREMADE,
            fund: { id: bundle.id, name: bundle.name },
            bundleConstituents: constituents,
            premadeId: bundle.id || "",
            amount: numeric,
        }])
    };

    const handleConfirm = () => {
        // proceed to confirm screen (current order already set)
        onClose();
        router.push("/(transaction)/confirm-transaction");
    };

    return (
        <View style={[styles.container, { height: drawerHeight }]}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <VStack space="md">
                    <Heading size="lg">{bundle.name || 'Portfolio'}</Heading>
                    {bundle.description ? <Text>{bundle.description}</Text> : null}

                    {/* Render constituents grouped if structure supports categories */}
                    <VStack>
                        <Text style={styles.inputLabel}>Enter amount</Text>
                        <Input>
                            <InputField
                                keyboardType="numeric"
                                placeholder="0.00"
                                value={amount}
                                onChangeText={handleAmountChange}
                                style={styles.input}
                            />
                        </Input>
                    </VStack>

                    {/* Render constituents grouped using reusable component (pass total amount) */}
                    <BundleConstituents constituents={constituents} totalAmount={amountNumeric} />

                    <HStack space="sm">
                        <Button
                            variant="outline"
                            size="lg"
                            onPress={handleAddToCart}
                            isDisabled={amountNumeric <= 0}
                            style={{ flex: 1, borderRadius: 10 }}
                        >
                            <ButtonText>Add to Cart</ButtonText>
                        </Button>
                        <Button
                            size="lg"
                            action="primary"
                            onPress={handleConfirm}
                            isDisabled={amountNumeric <= 0}
                            style={{ flex: 1, borderRadius: 10 }}
                        >
                            <ButtonText className="text-white">Invest Now</ButtonText>
                        </Button>
                    </HStack>
                </VStack>
            </ScrollView>

            <CartModeConflictDrawer
                reason={conflict}
                onCancel={() => setConflict(null)}
                onClearAndRetry={handleClearAndRetry}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    scrollContent: {
        paddingBottom: 40,
    },
    container: {
        paddingTop: 16,
        width: "100%",
    },
    groupTitle: {
        fontWeight: '700',
        marginTop: 8,
        marginBottom: 6,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
        alignItems: 'center',
    },
    inputLabel: {
        fontSize: 12,
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: '#E6EEF9',
        padding: 10,
        borderRadius: 8,
        fontSize: 16,
        backgroundColor: '#FFFFFF',
    },
});