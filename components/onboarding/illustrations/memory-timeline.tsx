import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';
import { SHADOW_CARD } from '@/constants/theme';

type Row = { emoji: string; label: string };

const ROWS: Row[] = [
    { emoji: '👣', label: 'First steps · Photo' },
    { emoji: '📈', label: 'Fund reached ₹1,00,000' },
    { emoji: '💌', label: 'A letter from Dadi' },
];

export function MemoryTimelineIllustration() {
    const theme = useFinhiteTheme();

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[theme.gold, theme.primary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.rail}
            />
            {ROWS.map((row) => (
                <View key={row.label} style={styles.row}>
                    <View style={[styles.tile, { backgroundColor: theme.surface }, SHADOW_CARD]}>
                        <Text style={styles.emoji}>{row.emoji}</Text>
                    </View>
                    <View style={[styles.pill, { backgroundColor: theme.surface }, SHADOW_CARD]}>
                        <Text style={[styles.pillText, { color: theme.ink }]}>
                            {row.label}
                        </Text>
                    </View>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
        paddingHorizontal: 22,
        paddingVertical: 26,
        gap: 14,
        justifyContent: 'center',
    },
    rail: {
        position: 'absolute',
        left: 44,
        top: 20,
        bottom: 20,
        width: 3,
        borderRadius: 3,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        marginLeft: 20,
    },
    tile: {
        width: 48,
        height: 48,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1,
    },
    emoji: {
        fontSize: 20,
    },
    pill: {
        paddingVertical: 9,
        paddingHorizontal: 13,
        borderRadius: 14,
        flexShrink: 1,
    },
    pillText: {
        fontSize: 12,
        fontWeight: '600',
    },
});

export default MemoryTimelineIllustration;
