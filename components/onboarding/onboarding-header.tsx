import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';
import { AppLogo } from '@/components/ui/app-logo';

type Props = {
    onSkip: () => void;
};

export function OnboardingHeader({ onSkip }: Props) {
    const theme = useFinhiteTheme();

    return (
        <View style={styles.container}>
            <AppLogo size={44} />
            <TouchableOpacity onPress={onSkip} hitSlop={12} activeOpacity={0.7}>
                <Text style={[styles.skip, { color: theme.muted }]}>Skip</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 4,
    },
    skip: {
        fontSize: 13,
        fontWeight: '600',
        paddingHorizontal: 8,
        paddingVertical: 6,
    },
});

export default OnboardingHeader;
