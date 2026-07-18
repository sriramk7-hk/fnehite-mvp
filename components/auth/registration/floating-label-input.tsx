import React, { useState } from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';
import { Text } from '@/components/ui/text';
import { THEME_COLORS } from '@/constants/theme';

type Props = Omit<TextInputProps, 'onChange'> & {
    label: string;
    value: string;
    onChangeText: (value: string) => void;
    error?: string;
    rightSlot?: React.ReactNode;
    leftSlot?: React.ReactNode;
    containerClassName?: string;
};

export function FloatingLabelInput({
    label,
    value,
    onChangeText,
    error,
    rightSlot,
    leftSlot,
    onFocus,
    onBlur,
    containerClassName = '',
    style,
    ...rest
}: Props) {
    const [focused, setFocused] = useState(false);

    const borderColor = error
        ? '#ef4444'
        : focused
            ? THEME_COLORS[500]
            : '#e5e7eb';

    return (
        <View className={containerClassName} style={{ gap: 4 }}>
            <View
                style={{
                    borderWidth: 1,
                    borderColor,
                    borderRadius: 12,
                    paddingHorizontal: 14,
                    paddingVertical: 10,
                    backgroundColor: '#ffffff',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                }}
            >
                {leftSlot}
                <View style={{ flex: 1 }}>
                    <Text
                        className="text-[10px] font-semibold text-gray-400"
                        style={{ letterSpacing: 1, textTransform: 'uppercase' }}
                    >
                        {label}
                    </Text>
                    <TextInput
                        {...rest}
                        value={value}
                        onChangeText={onChangeText}
                        onFocus={(e) => {
                            setFocused(true);
                            onFocus?.(e);
                        }}
                        onBlur={(e) => {
                            setFocused(false);
                            onBlur?.(e);
                        }}
                        placeholderTextColor="#cbd5e1"
                        style={[
                            {
                                fontSize: 16,
                                color: '#111827',
                                paddingVertical: 2,
                                paddingHorizontal: 0,
                            },
                            style,
                        ]}
                    />
                </View>
                {rightSlot}
            </View>
            {error ? <Text className="text-xs text-red-500 ml-1">{error}</Text> : null}
        </View>
    );
}

export default FloatingLabelInput;
