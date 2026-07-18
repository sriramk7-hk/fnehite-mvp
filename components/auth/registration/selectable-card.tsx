import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { THEME_COLORS } from '@/constants/theme';

type Props = {
    title: string;
    description?: string;
    icon?: React.ReactNode;
    trailing?: React.ReactNode;
    selected: boolean;
    onPress: () => void;
    testID?: string;
};

export function SelectableCard({ title, description, icon, trailing, selected, onPress, testID }: Props) {
    return (
        <TouchableOpacity
            testID={testID}
            activeOpacity={0.85}
            onPress={onPress}
            style={{
                borderWidth: 1,
                borderColor: selected ? THEME_COLORS[500] : '#e5e7eb',
                backgroundColor: selected ? '#ecfeff' : '#ffffff',
                borderRadius: 14,
                padding: 14,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
            }}
        >
            {icon ? (
                <View
                    style={{
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: selected ? '#cffafe' : '#f3f4f6',
                    }}
                >
                    {icon}
                </View>
            ) : null}
            <View style={{ flex: 1 }}>
                <Text className="text-base font-semibold text-gray-900">{title}</Text>
                {description ? (
                    <Text className="text-xs text-gray-500" style={{ marginTop: 2 }}>
                        {description}
                    </Text>
                ) : null}
            </View>
            {trailing}
            <View
                style={{
                    width: 20,
                    height: 20,
                    borderRadius: 10,
                    borderWidth: 2,
                    borderColor: selected ? THEME_COLORS[500] : '#cbd5e1',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: selected ? THEME_COLORS[500] : '#ffffff',
                }}
            >
                {selected ? (
                    <View
                        style={{
                            width: 8,
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: '#ffffff',
                        }}
                    />
                ) : null}
            </View>
        </TouchableOpacity>
    );
}

export default SelectableCard;
