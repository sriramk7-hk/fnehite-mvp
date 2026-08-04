import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

type Props = {
    count: number;
    activeIndex: number;
    accentColor: string;
};

export function OnboardingDots({ count, activeIndex, accentColor }: Props) {
    const theme = useFinhiteTheme();

    return (
        <View style={styles.row}>
            {Array.from({ length: count }).map((_, i) => {
                const isActive = i === activeIndex;
                return (
                    <View
                        key={i}
                        style={[
                            styles.dot,
                            isActive
                                ? { width: 22, backgroundColor: accentColor }
                                : { width: 6, backgroundColor: theme.line },
                        ]}
                    />
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 6,
    },
    dot: {
        height: 6,
        borderRadius: 99,
    },
});

export default OnboardingDots;
