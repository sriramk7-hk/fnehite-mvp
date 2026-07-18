import React from 'react';
import { View } from 'react-native';
import type { RiskLevel } from '@/data/registration';

type Props = {
    level: RiskLevel;
    activeColor?: string;
};

export function BarMeterIcon({ level, activeColor = '#0891b2' }: Props) {
    const bars = [1, 2, 3, 4, 5] as const;
    return (
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 2, height: 20 }}>
            {bars.map((b) => (
                <View
                    key={`bar-${b}`}
                    style={{
                        width: 3,
                        height: 4 + b * 3,
                        borderRadius: 1,
                        backgroundColor: b <= level ? activeColor : '#e5e7eb',
                    }}
                />
            ))}
        </View>
    );
}

export default BarMeterIcon;
