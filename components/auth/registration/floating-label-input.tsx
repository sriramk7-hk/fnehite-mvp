import React, { useState } from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';
import { Text } from '@/components/ui/text';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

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
    const theme = useFinhiteTheme();
    const [focused, setFocused] = useState(false);

    const borderColor = error
        ? theme.danger
        : focused
            ? theme.primary
            : theme.line;

    return (
        <View className={containerClassName} style={{ gap: 4 }}>
            <View
                style={{
                    borderWidth: 1,
                    borderColor,
                    borderRadius: 12,
                    paddingHorizontal: 14,
                    paddingVertical: 10,
                    backgroundColor: theme.surface,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                }}
            >
                {leftSlot}
                <View style={{ flex: 1 }}>
                    <Text
                        className="text-[10px] font-semibold"
                        style={{ letterSpacing: 1, textTransform: 'uppercase', color: theme.muted }}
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
                        placeholderTextColor={theme.muted}
                        style={[
                            {
                                fontSize: 16,
                                color: theme.ink,
                                paddingVertical: 2,
                                paddingHorizontal: 0,
                            },
                            style,
                        ]}
                    />
                </View>
                {rightSlot}
            </View>
            {error ? <Text className="text-xs ml-1" style={{ color: theme.danger }}>{error}</Text> : null}
        </View>
    );
}

export default FloatingLabelInput;
