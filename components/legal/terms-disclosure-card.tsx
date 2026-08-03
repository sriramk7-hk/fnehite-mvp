import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { openBrowserAsync, WebBrowserPresentationStyle } from 'expo-web-browser';
import { Surface } from '@/components/ui/surface';
import { Text } from '@/components/ui/text';
import { ACCENT_COLORS } from '@/constants/theme';
import { TERMS_AND_CONDITIONS_URL } from '@/constants/constants';

type Props = {
    variant?: 'default' | 'compact';
};

async function openTerms() {
    if (process.env.EXPO_OS === 'web') {
        if (typeof window !== 'undefined') window.open(TERMS_AND_CONDITIONS_URL, '_blank');
        return;
    }
    await openBrowserAsync(TERMS_AND_CONDITIONS_URL, {
        presentationStyle: WebBrowserPresentationStyle.AUTOMATIC,
    });
}

export function TermsDisclosureCard({ variant = 'default' }: Props) {
    const isCompact = variant === 'compact';
    return (
        <Surface style={[styles.card, isCompact && styles.cardCompact]}>
            <View style={styles.row}>
                <MaterialCommunityIcons
                    name="shield-check-outline"
                    size={isCompact ? 16 : 18}
                    color={ACCENT_COLORS.finhite_blue}
                />
                <Text style={[styles.text, isCompact && styles.textCompact]}>
                    By proceeding, you agree to our{' '}
                    <Text style={styles.link} onPress={openTerms}>
                        Terms & Conditions
                    </Text>
                </Text>
                {!isCompact ? (
                    <Pressable onPress={openTerms} hitSlop={8} style={styles.viewPill}>
                        <Text style={styles.viewPillText}>View</Text>
                    </Pressable>
                ) : null}
            </View>
        </Surface>
    );
}

export default TermsDisclosureCard;

const styles = StyleSheet.create({
    card: {
        padding: 14,
        borderWidth: 1,
        borderColor: '#dbeafe',
        backgroundColor: '#eff6ff',
        borderRadius: 16,
    },
    cardCompact: {
        padding: 10,
        borderRadius: 12,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    text: {
        flex: 1,
        fontSize: 13,
        color: '#1e3a8a',
        lineHeight: 18,
    },
    textCompact: {
        fontSize: 12,
        lineHeight: 16,
    },
    link: {
        color: ACCENT_COLORS.finhite_blue,
        fontWeight: '700',
        textDecorationLine: 'underline',
    },
    viewPill: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: '#bfdbfe',
        backgroundColor: '#ffffff',
    },
    viewPillText: {
        fontSize: 12,
        fontWeight: '700',
        color: ACCENT_COLORS.finhite_blue,
    },
});
