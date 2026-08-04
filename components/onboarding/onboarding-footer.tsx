import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button, ButtonText } from '@/components/ui/button';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

type Props = {
    isLast: boolean;
    onNext: () => void;
    onCreateAccount: () => void;
    onLogin: () => void;
};

export function OnboardingFooter({ isLast, onNext, onCreateAccount, onLogin }: Props) {
    const theme = useFinhiteTheme();

    return (
        <View style={styles.container}>
            <Button
                size="lg"
                onPress={isLast ? onCreateAccount : onNext}
                style={[styles.primaryBtn, { backgroundColor: theme.primary }]}
            >
                <ButtonText style={[styles.primaryText, { color: theme.onPrimary }]}>
                    {isLast ? 'Get Started' : 'Next'}
                </ButtonText>
            </Button>

            {isLast ? (
                <Pressable onPress={onLogin} hitSlop={8} style={styles.linkWrap}>
                    <Text style={[styles.linkText, { color: theme.primary }]}>
                        I Already Have an Account
                    </Text>
                </Pressable>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
    },
    primaryBtn: {
        height: 56,
        borderRadius: 999,
        paddingVertical: 16,
    },
    primaryText: {
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: -0.15,
    },
    linkWrap: {
        alignItems: 'center',
        marginTop: 6,
        paddingVertical: 10,
    },
    linkText: {
        fontSize: 14,
        fontWeight: '600',
    },
});

export default OnboardingFooter;
