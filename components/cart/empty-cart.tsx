import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CART_COPY } from '@/constants/cart';

export default function EmptyCart() {
    return (
        <VStack style={styles.wrap} space="md">
            <View style={styles.iconRing}>
                <MaterialCommunityIcons name="cart-outline" size={48} color="#94a3b8" />
            </View>
            <Text style={styles.title}>{CART_COPY.EMPTY_TITLE}</Text>
            <Text style={styles.body}>{CART_COPY.EMPTY_BODY}</Text>
        </VStack>
    );
}

const styles = StyleSheet.create({
    wrap: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 64,
        paddingHorizontal: 24
    },
    iconRing: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: '#f1f5f9',
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0f172a',
        textAlign: 'center'
    },
    body: {
        fontSize: 14,
        color: '#64748b',
        textAlign: 'center'
    }
});
