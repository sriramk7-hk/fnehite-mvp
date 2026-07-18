import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { SegmentedProgress } from './segmented-progress';

type Props = {
    step: number;
    total: number;
    onBack: () => void;
};

export function StepHeader({ step, total, onBack }: Props) {
    return (
        <View className="flex-row items-center" style={{ gap: 10 }}>
            <TouchableOpacity onPress={onBack} hitSlop={12} accessibilityLabel="Back">
                <ChevronLeft size={22} color="#111827" />
            </TouchableOpacity>
            <SegmentedProgress step={step} total={total} />
            <Text className="text-xs text-gray-500">{`${step}/${total}`}</Text>
        </View>
    );
}

export default StepHeader;
