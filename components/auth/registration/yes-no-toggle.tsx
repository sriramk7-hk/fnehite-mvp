import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Text } from '@/components/ui/text';

type Props = {
    value: string;
    yesValue: string;
    noValue: string;
    onChange: (v: string) => void;
    yesLabel?: string;
    noLabel?: string;
};

export function YesNoToggle({
    value,
    yesValue,
    noValue,
    onChange,
    yesLabel = 'Yes',
    noLabel = 'No',
}: Props) {
    const Pill = ({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) => (
        <TouchableOpacity
            activeOpacity={0.85}
            onPress={onPress}
            style={{
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 999,
                backgroundColor: active ? '#111827' : '#ffffff',
                borderWidth: 1,
                borderColor: active ? '#111827' : '#e5e7eb',
            }}
        >
            <Text className={active ? 'text-white text-sm font-semibold' : 'text-gray-700 text-sm font-medium'}>
                {label}
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={{ flexDirection: 'row', gap: 8 }}>
            <Pill label={yesLabel} active={value === yesValue} onPress={() => onChange(yesValue)} />
            <Pill label={noLabel} active={value === noValue} onPress={() => onChange(noValue)} />
        </View>
    );
}

export default YesNoToggle;
