import React from 'react';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import { FloatingLabelInput } from './floating-label-input';

type Props = {
    value: string;
    onChange: (v: string) => void;
    label?: string;
};

export function PhoneInput({ value, onChange, label = 'Mobile Number' }: Props) {
    const handleChange = (raw: string) => {
        const digits = raw.replace(/[^0-9]/g, '').slice(0, 10);
        onChange(digits);
    };

    return (
        <FloatingLabelInput
            label={label}
            value={value}
            onChangeText={handleChange}
            keyboardType="number-pad"
            placeholder="98765 43210"
            maxLength={10}
            leftSlot={
                <View
                    style={{
                        paddingRight: 10,
                        borderRightWidth: 1,
                        borderRightColor: '#e5e7eb',
                    }}
                >
                    <Text className="text-base text-gray-900">+91</Text>
                </View>
            }
        />
    );
}

export default PhoneInput;
