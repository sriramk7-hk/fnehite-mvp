import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';
import type { OnboardingAccent } from '@/data/onboarding';

type Props = {
    illustration: React.ReactNode;
    title: string;
    subtitle: string;
    accent: OnboardingAccent;
    width: number;
};

const SOFT_KEY: Record<OnboardingAccent, 'primarySoft' | 'coralSoft' | 'goldSoft'> = {
    primary: 'primarySoft',
    coral: 'coralSoft',
    gold: 'goldSoft',
};

export function OnboardingSlide({ illustration, title, subtitle, accent, width }: Props) {
    const theme = useFinhiteTheme();
    const softBg = theme[SOFT_KEY[accent]];

    return (
        <View style={[styles.container, { width }]}>
            <View style={[styles.illustrationBox, { backgroundColor: softBg }]}>
                {illustration}
            </View>
            <View style={styles.textBlock}>
                <Text style={[styles.title, { color: theme.ink }]}>{title}</Text>
                <Text style={[styles.subtitle, { color: theme.muted }]}>{subtitle}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        justifyContent: 'center',
        gap: 30,
    },
    illustrationBox: {
        height: 280,
        borderRadius: 28,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    textBlock: {
        gap: 0,
    },
    title: {
        fontSize: 27,
        fontWeight: '800',
        letterSpacing: -0.7,
        lineHeight: 32,
    },
    subtitle: {
        marginTop: 10,
        fontSize: 14,
        lineHeight: 22,
    },
});

export default OnboardingSlide;
