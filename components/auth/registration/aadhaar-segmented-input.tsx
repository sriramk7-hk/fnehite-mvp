import React, { useRef } from 'react';
import { TextInput, View, type NativeSyntheticEvent, type TextInputKeyPressEventData } from 'react-native';
import { Text } from '@/components/ui/text';
import { THEME_COLORS } from '@/constants/theme';

type Props = {
    value: string;
    onChange: (v: string) => void;
    label?: string;
};

export function AadhaarSegmentedInput({ value, onChange, label = 'Last 4 digits of Aadhaar' }: Props) {
    const inputs = useRef<Array<TextInput | null>>([null, null, null, null]);
    const digits = value.padEnd(4, ' ').slice(0, 4).split('');

    const setDigit = (index: number, digit: string) => {
        const arr = value.padEnd(4, ' ').slice(0, 4).split('');
        arr[index] = digit;
        const joined = arr.join('').trimEnd();
        onChange(joined);
    };

    const handleChange = (index: number, raw: string) => {
        const digit = raw.replace(/[^0-9]/g, '').slice(-1);
        if (!digit) {
            setDigit(index, ' ');
            return;
        }
        setDigit(index, digit);
        if (index < 3) inputs.current[index + 1]?.focus();
    };

    const handleKeyPress = (
        index: number,
        e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    ) => {
        if (e.nativeEvent.key === 'Backspace') {
            const currentEmpty = !digits[index] || digits[index] === ' ';
            if (currentEmpty && index > 0) {
                inputs.current[index - 1]?.focus();
                setDigit(index - 1, ' ');
            }
        }
    };

    return (
        <View style={{ gap: 8 }}>
            <Text
                className="text-[10px] font-semibold text-gray-400"
                style={{ letterSpacing: 1, textTransform: 'uppercase' }}
            >
                {label}
            </Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
                {[0, 1, 2, 3].map((i) => {
                    const filled = digits[i] && digits[i] !== ' ';
                    return (
                        <TextInput
                            key={`aadhaar-${i}`}
                            ref={(el) => {
                                inputs.current[i] = el;
                            }}
                            value={digits[i] && digits[i] !== ' ' ? digits[i] : ''}
                            onChangeText={(raw) => handleChange(i, raw)}
                            onKeyPress={(e) => handleKeyPress(i, e)}
                            keyboardType="number-pad"
                            maxLength={1}
                            style={{
                                flex: 1,
                                height: 56,
                                borderRadius: 12,
                                borderWidth: 1,
                                borderColor: filled ? THEME_COLORS[500] : '#e5e7eb',
                                textAlign: 'center',
                                fontSize: 22,
                                fontWeight: '600',
                                color: '#111827',
                                backgroundColor: '#ffffff',
                            }}
                        />
                    );
                })}
            </View>
        </View>
    );
}

export default AadhaarSegmentedInput;
