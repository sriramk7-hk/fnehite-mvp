import React from 'react';
import { ActivityIndicator, TouchableOpacity } from 'react-native';
import { Text } from '@/components/ui/text';

type Props = {
    label: string;
    onPress: () => void;
    disabled?: boolean;
    loading?: boolean;
};

export function PrimaryActionButton({ label, onPress, disabled, loading }: Props) {
    const isDisabled = disabled || loading;
    return (
        <TouchableOpacity
            activeOpacity={0.85}
            onPress={onPress}
            disabled={isDisabled}
            style={{
                backgroundColor: isDisabled ? '#9ca3af' : '#111827',
                borderRadius: 14,
                paddingVertical: 14,
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                gap: 10,
            }}
        >
            {loading ? <ActivityIndicator color="#ffffff" /> : null}
            <Text className="text-white text-base font-semibold">{label}</Text>
        </TouchableOpacity>
    );
}

export default PrimaryActionButton;
