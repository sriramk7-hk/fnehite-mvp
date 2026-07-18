import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text } from '@/components/ui/text';

type Props = {
    onSkip: () => void;
};

export function OnboardingHeader({ onSkip }: Props) {
    return (
        <View
            style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingHorizontal: 4,
                paddingVertical: 12,
            }}
        >
            <Text
                style={{
                    fontSize: 14,
                    fontWeight: '800',
                    letterSpacing: 1.6,
                    color: '#111827',
                }}
            >
                FINHITE
            </Text>
            <TouchableOpacity onPress={onSkip} hitSlop={12} activeOpacity={0.7}>
                <Text style={{ fontSize: 14, color: '#6b7280' }}>Skip</Text>
            </TouchableOpacity>
        </View>
    );
}

export default OnboardingHeader;
