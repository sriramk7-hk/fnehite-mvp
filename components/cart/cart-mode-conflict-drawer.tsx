import React from 'react';
import { StyleSheet, Modal, ScrollView, Pressable } from 'react-native';
import { useDrawerMaxHeight } from '@/hooks/use-drawer-max-height';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Button, ButtonText } from '@/components/ui/button';
import { CART_ADD_ERROR, CART_COPY, type CartAddErrorType } from '@/constants/cart';

type Props = {
    reason: CartAddErrorType | null;
    onCancel: () => void;
    onClearAndRetry: () => void;
};

/**
 * Prompt shown when addItem is rejected due to mode / investor / limit
 * conflict. Offers "Clear cart & add" for mode/investor conflicts and a
 * simple "OK" for cart-full.
 */
export default function CartModeConflictDrawer({ reason, onCancel, onClearAndRetry }: Props) {
    const maxHeight = useDrawerMaxHeight();
    const insets = useSafeAreaInsets();
    if (!reason) return null;

    const isFull = reason === CART_ADD_ERROR.CART_FULL;
    const title = isFull
        ? CART_COPY.CART_FULL_TITLE
        : reason === CART_ADD_ERROR.INVESTOR_CONFLICT
            ? CART_COPY.INVESTOR_CONFLICT_TITLE
            : CART_COPY.MODE_CONFLICT_TITLE;
    const body = isFull
        ? CART_COPY.CART_FULL_BODY
        : reason === CART_ADD_ERROR.INVESTOR_CONFLICT
            ? CART_COPY.INVESTOR_CONFLICT_BODY
            : CART_COPY.MODE_CONFLICT_BODY;

    return (
        <Modal transparent visible animationType="fade" onRequestClose={onCancel}>
            <Pressable style={styles.backdrop} onPress={onCancel}>
                <Pressable style={[styles.sheet, { maxHeight, paddingBottom: Math.max(20, insets.bottom) }]} onPress={(e) => e.stopPropagation()}>
                    <ScrollView style={{ flexShrink: 1 }} keyboardShouldPersistTaps="handled">
                    <VStack space="md">
                        <Text style={styles.title}>{title}</Text>
                        <Text style={styles.body}>{body}</Text>
                        <HStack space="sm" className="justify-end flex-wrap">
                            <Button variant="outline" onPress={onCancel}>
                                <ButtonText>{isFull ? 'OK' : 'Cancel'}</ButtonText>
                            </Button>
                            {!isFull && (
                                <Button onPress={onClearAndRetry}>
                                    <ButtonText>Clear cart & add</ButtonText>
                                </Button>
                            )}
                        </HStack>
                    </VStack>
                    </ScrollView>
                </Pressable>
            </Pressable>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.35)',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    sheet: {
        width: '100%',
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 20
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0f172a'
    },
    body: {
        fontSize: 14,
        color: '#475569',
        lineHeight: 20
    }
});
