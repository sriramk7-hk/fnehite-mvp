import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCartStore } from '@/stores/cart-store';

/**
 * Small cart icon with an item-count bubble. Tapping it routes to the
 * cart list at `/(cart)`. Renders nothing when the cart is empty so the
 * badge does not visually clutter the header for users who never open
 * the cart.
 */
export default function CartBadge({ hideWhenEmpty = false }: { hideWhenEmpty?: boolean }) {
    const router = useRouter();
    const count = useCartStore((s) => s.items.length);

    if (hideWhenEmpty && count === 0) return null;

    return (
        <Pressable onPress={() => router.push('/(cart)' as any)} hitSlop={12} style={styles.wrap}>
            <MaterialCommunityIcons name="cart-outline" size={22} color="#0f172a" />
            {count > 0 && (
                <View style={styles.bubble}>
                    <Text style={styles.bubbleText}>{count > 99 ? '99+' : String(count)}</Text>
                </View>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    wrap: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center'
    },
    bubble: {
        position: 'absolute',
        top: -2,
        right: -4,
        minWidth: 16,
        height: 16,
        paddingHorizontal: 3,
        borderRadius: 8,
        backgroundColor: '#ef4444',
        alignItems: 'center',
        justifyContent: 'center'
    },
    bubbleText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '700'
    }
});
