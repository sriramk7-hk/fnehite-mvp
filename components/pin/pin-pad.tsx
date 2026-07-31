import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Delete } from 'lucide-react-native';
import { Text } from '@/components/ui/text';

type Props = {
    value: string;
    onChange: (next: string) => void;
    length?: number;
    disabled?: boolean;
    error?: boolean;
    leftAction?: React.ReactNode;
};

const DOT_SIZE = 16;
const KEY_SIZE = 72;

const KEYS: (string | 'back' | null)[] = [
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9',
    null, '0', 'back',
];

export function PinPad({
    value,
    onChange,
    length = 4,
    disabled = false,
    error = false,
    leftAction,
}: Props) {
    const press = (key: string | 'back' | null) => {
        if (disabled || key === null) return;
        if (key === 'back') {
            onChange(value.slice(0, -1));
            return;
        }
        if (value.length >= length) return;
        onChange(value + key);
    };

    return (
        <View style={{ gap: 32, alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', gap: 18 }}>
                {Array.from({ length }).map((_, i) => {
                    const filled = i < value.length;
                    const bg = error ? '#ef4444' : filled ? '#111827' : 'transparent';
                    const border = error ? '#ef4444' : '#d1d5db';
                    return (
                        <View
                            key={i}
                            style={{
                                width: DOT_SIZE,
                                height: DOT_SIZE,
                                borderRadius: DOT_SIZE / 2,
                                backgroundColor: bg,
                                borderWidth: filled ? 0 : 1.5,
                                borderColor: border,
                            }}
                        />
                    );
                })}
            </View>

            <View style={{ width: KEY_SIZE * 3 + 48, gap: 12 }}>
                {[0, 1, 2, 3].map((row) => (
                    <View
                        key={row}
                        style={{ flexDirection: 'row', justifyContent: 'space-between' }}
                    >
                        {KEYS.slice(row * 3, row * 3 + 3).map((k, colIdx) => {
                            const isBack = k === 'back';
                            const isEmpty = k === null;
                            const isLeftSlot = row === 3 && colIdx === 0 && isEmpty && !!leftAction;

                            if (isEmpty && !isLeftSlot) {
                                return <View key={colIdx} style={{ width: KEY_SIZE, height: KEY_SIZE }} />;
                            }

                            if (isLeftSlot) {
                                return (
                                    <View
                                        key={colIdx}
                                        style={{
                                            width: KEY_SIZE,
                                            height: KEY_SIZE,
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}
                                    >
                                        {leftAction}
                                    </View>
                                );
                            }

                            return (
                                <TouchableOpacity
                                    key={colIdx}
                                    activeOpacity={0.7}
                                    disabled={disabled}
                                    onPress={() => press(k)}
                                    style={{
                                        width: KEY_SIZE,
                                        height: KEY_SIZE,
                                        borderRadius: KEY_SIZE / 2,
                                        backgroundColor: '#f3f4f6',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        opacity: disabled ? 0.5 : 1,
                                    }}
                                >
                                    {isBack ? (
                                        <Delete color="#111827" size={26} />
                                    ) : (
                                        <Text
                                            className="text-gray-900"
                                            style={{ fontSize: 28, fontWeight: '500' }}
                                        >
                                            {k}
                                        </Text>
                                    )}
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                ))}
            </View>
        </View>
    );
}

export default PinPad;
