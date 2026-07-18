import React from 'react';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import type { InvestingTimelineOption } from '@/data/registration';
import { SelectableCard } from './selectable-card';

type Props = {
    option: InvestingTimelineOption;
    selected: boolean;
    onPress: () => void;
};

export function HorizonCard({ option, selected, onPress }: Props) {
    return (
        <SelectableCard
            title={option.header}
            description={option.description}
            selected={selected}
            onPress={onPress}
            trailing={
                <View
                    style={{
                        paddingHorizontal: 8,
                        paddingVertical: 3,
                        borderRadius: 999,
                        backgroundColor: '#f1f5f9',
                    }}
                >
                    <Text className="text-xs font-semibold text-gray-600">{option.rangeChip}</Text>
                </View>
            }
        />
    );
}

export default HorizonCard;
