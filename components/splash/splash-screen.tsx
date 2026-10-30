import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
    cancelAnimation,
    Easing,
    ReduceMotion,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Button, ButtonText } from '@/components/ui/button';
import { AppLogo } from '@/components/ui/app-logo';
import { WHITE } from '@/constants/theme';

const INDIGO_INK = '#3A2C8E';
const GRADIENT_COLORS = ['#40309B', '#5A46C6', '#7B62E8'] as const;

type Props = {
    loading?: boolean;
    onContinue?: () => void;
};

export function SplashScreen({ loading = false, onContinue }: Props) {
    const logoOpacity = useSharedValue(1);

    useEffect(() => {
        logoOpacity.value = loading
            ? withRepeat(
                withTiming(0.65, {
                    duration: 900,
                    easing: Easing.inOut(Easing.quad),
                }),
                -1,
                true,
                undefined,
                ReduceMotion.System,
            )
            : withTiming(1, { duration: 180 });

        return () => cancelAnimation(logoOpacity);
    }, [loading, logoOpacity]);

    const logoStyle = useAnimatedStyle(() => ({
        opacity: logoOpacity.value,
    }));

    return (
        <LinearGradient
            colors={GRADIENT_COLORS}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.fill}
        >
            <StatusBar style="light" />
            <SafeAreaView style={styles.fill} edges={['top', 'bottom']}>
                <View style={styles.hero}>
                    <Animated.View style={logoStyle}>
                        <AppLogo size={184} />
                    </Animated.View>
                    <View style={styles.wordmarkBlock}>
                        <Text style={styles.wordmark}>Finhite</Text>
                        <Text style={styles.tagline}>
                            {'Invest in their dreams.\nPreserve their journey.'}
                        </Text>
                    </View>
                </View>

                {onContinue ? (
                    <View style={styles.footer}>
                        <Button
                            size="lg"
                            onPress={onContinue}
                            style={styles.continueBtn}
                        >
                            <ButtonText style={styles.continueText}>Continue</ButtonText>
                        </Button>
                        <View style={styles.secureRow}>
                            <View style={styles.lockPill}>
                                <Text style={styles.lockGlyph}>🔒</Text>
                            </View>
                            <Text style={styles.secureText}>
                                Bank-grade 256-bit encryption
                            </Text>
                        </View>
                    </View>
                ) : null}
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    fill: { flex: 1 },
    hero: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 28,
        paddingHorizontal: 20,
    },
    wordmarkBlock: {
        alignItems: 'center',
    },
    wordmark: {
        color: WHITE,
        fontSize: 36,
        fontWeight: '800',
        letterSpacing: -1,
    },
    tagline: {
        color: 'rgba(255,255,255,0.85)',
        fontSize: 13.5,
        fontWeight: '500',
        marginTop: 8,
        textAlign: 'center',
        lineHeight: 20,
    },
    footer: {
        paddingHorizontal: 20,
        paddingBottom: 44,
    },
    continueBtn: {
        backgroundColor: WHITE,
        borderRadius: 999,
        paddingVertical: 16,
        height: 56,
    },
    continueText: {
        color: INDIGO_INK,
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: -0.15,
    },
    secureRow: {
        marginTop: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
    },
    lockPill: {
        width: 20,
        height: 20,
        borderRadius: 7,
        backgroundColor: 'rgba(255,255,255,0.18)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    lockGlyph: {
        fontSize: 10,
        color: WHITE,
    },
    secureText: {
        color: 'rgba(255,255,255,0.75)',
        fontSize: 11.5,
        fontWeight: '500',
    },
});
