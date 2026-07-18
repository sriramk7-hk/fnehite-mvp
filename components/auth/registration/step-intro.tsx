import React from 'react';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';

type Props = {
    title: string;
    subtitle?: string;
};

export function StepIntro({ title, subtitle }: Props) {
    return (
        <View style={{ gap: 6 }}>
            <Text className="text-2xl font-bold text-gray-900">{title}</Text>
            {subtitle ? <Text className="text-sm text-gray-500">{subtitle}</Text> : null}
        </View>
    );
}

export default StepIntro;
