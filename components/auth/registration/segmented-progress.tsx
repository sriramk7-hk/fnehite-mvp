import React from 'react';
import { View } from 'react-native';
import { THEME_COLORS } from '@/constants/theme';

type Props = {
    step: number;
    total: number;
    className?: string;
};

export function SegmentedProgress({ step, total, className = '' }: Props) {
    const segments = Array.from({ length: total }, (_, i) => i);
    const filledColor = THEME_COLORS[500];
    const emptyColor = '#e5e7eb';

    return (
        <View className={`flex-row flex-1 ${className}`} style={{ gap: 6 }}>
            {segments.map((i) => (
                <View
                    key={`seg-${i}`}
                    style={{
                        flex: 1,
                        height: 4,
                        borderRadius: 999,
                        backgroundColor: i < step ? filledColor : emptyColor,
                    }}
                />
            ))}
        </View>
    );
}

export default SegmentedProgress;
