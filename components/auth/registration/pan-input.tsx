import React from 'react';
import { View } from 'react-native';
import { Check } from 'lucide-react-native';
import { FloatingLabelInput } from './floating-label-input';

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

export function isValidPan(value: string): boolean {
    return PAN_REGEX.test(value);
}

type Props = {
    value: string;
    onChange: (v: string) => void;
    label?: string;
};

export function PanInput({ value, onChange, label = 'PAN Number' }: Props) {
    const handleChange = (raw: string) => {
        const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10);
        onChange(cleaned);
    };

    const valid = isValidPan(value);

    return (
        <FloatingLabelInput
            label={label}
            value={value}
            onChangeText={handleChange}
            placeholder="ABCDE 1234 F"
            autoCapitalize="characters"
            autoCorrect={false}
            maxLength={10}
            rightSlot={
                valid ? (
                    <View
                        style={{
                            width: 22,
                            height: 22,
                            borderRadius: 11,
                            backgroundColor: '#10b981',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <Check size={14} color="#ffffff" />
                    </View>
                ) : null
            }
        />
    );
}

export default PanInput;
