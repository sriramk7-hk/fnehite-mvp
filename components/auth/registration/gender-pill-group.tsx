import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Text } from '@/components/ui/text';

export type GenderPillValue = 'male' | 'female' | 'other' | '';

type Props = {
    value: GenderPillValue;
    onChange: (v: GenderPillValue) => void;
    label?: string;
};

const OPTIONS: { label: string; value: Exclude<GenderPillValue, ''> }[] = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'Other', value: 'other' },
];

export function GenderPillGroup({ value, onChange, label = 'Gender' }: Props) {
    return (
        <View style={{ gap: 8 }}>
            <Text
                className="text-[10px] font-semibold text-gray-400"
                style={{ letterSpacing: 1, textTransform: 'uppercase' }}
            >
                {label}
            </Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
                {OPTIONS.map((opt) => {
                    const selected = value === opt.value;
                    return (
                        <TouchableOpacity
                            key={opt.value}
                            activeOpacity={0.85}
                            onPress={() => onChange(opt.value)}
                            style={{
                                flex: 1,
                                paddingVertical: 12,
                                borderRadius: 999,
                                alignItems: 'center',
                                backgroundColor: selected ? '#111827' : '#ffffff',
                                borderWidth: 1,
                                borderColor: selected ? '#111827' : '#e5e7eb',
                            }}
                        >
                            <Text
                                className={selected ? 'text-white font-semibold' : 'text-gray-700 font-medium'}
                            >
                                {opt.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}

export default GenderPillGroup;
