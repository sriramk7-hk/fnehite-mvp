import React from 'react';
import { View } from 'react-native';
import { Home, GraduationCap, Clock } from 'lucide-react-native';
import { Text } from '@/components/ui/text';

type GoalRow = {
    icon: React.ReactNode;
    label: string;
    progress: number;
};

const ICON_COLOR = '#0d9488';
const ICON_BG = '#ecfeff';

const ROWS: GoalRow[] = [
    {
        icon: <Home color={ICON_COLOR} size={20} strokeWidth={2} />,
        label: 'New home',
        progress: 0.72,
    },
    {
        icon: <GraduationCap color={ICON_COLOR} size={20} strokeWidth={2} />,
        label: "Aarav's education",
        progress: 0.38,
    },
    {
        icon: <Clock color={ICON_COLOR} size={20} strokeWidth={2} />,
        label: 'Retirement',
        progress: 0.15,
    },
];

export function SharedGoalsIllustration() {
    return (
        <View style={{ gap: 14, width: '100%' }}>
            {ROWS.map((row) => (
                <View
                    key={row.label}
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 12,
                    }}
                >
                    <View
                        style={{
                            width: 36,
                            height: 36,
                            borderRadius: 10,
                            backgroundColor: ICON_BG,
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        {row.icon}
                    </View>
                    <View style={{ flex: 1, gap: 6 }}>
                        <View
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 14,
                                    fontWeight: '600',
                                    color: '#111827',
                                }}
                            >
                                {row.label}
                            </Text>
                            <Text
                                style={{
                                    fontSize: 13,
                                    fontWeight: '600',
                                    color: '#111827',
                                }}
                            >
                                {Math.round(row.progress * 100)}%
                            </Text>
                        </View>
                        <View
                            style={{
                                height: 4,
                                borderRadius: 2,
                                backgroundColor: '#e5e7eb',
                                overflow: 'hidden',
                            }}
                        >
                            <View
                                style={{
                                    width: `${row.progress * 100}%`,
                                    height: '100%',
                                    backgroundColor: '#06b6d4',
                                }}
                            />
                        </View>
                    </View>
                </View>
            ))}
        </View>
    );
}

export default SharedGoalsIllustration;
