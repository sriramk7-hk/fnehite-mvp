import React from 'react';
import { StyleSheet, Modal, View, Pressable } from 'react-native';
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
                <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
                    <VStack space="md">
                        <Text style={styles.title}>{title}</Text>
                        <Text style={styles.body}>{body}</Text>
                        <HStack space="sm" className="justify-end">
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
                </Pressable>
            </Pressable>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.35)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24
    },
    sheet: {
        width: '100%',
        maxWidth: 420,
        backgroundColor: '#fff',
        borderRadius: 16,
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
