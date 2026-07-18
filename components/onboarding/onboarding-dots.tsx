import React from 'react';
import { View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    interpolate,
    interpolateColor,
    Extrapolation,
    type SharedValue,
} from 'react-native-reanimated';

type Props = {
    count: number;
    scrollX: SharedValue<number>;
    slideWidth: number;
};

type DotProps = {
    index: number;
    scrollX: SharedValue<number>;
    slideWidth: number;
};

function Dot({ index, scrollX, slideWidth }: DotProps) {
    const style = useAnimatedStyle(() => {
        const input = [
            (index - 1) * slideWidth,
            index * slideWidth,
            (index + 1) * slideWidth,
        ];
        const width = interpolate(scrollX.value, input, [8, 24, 8], Extrapolation.CLAMP);
        const backgroundColor = interpolateColor(scrollX.value, input, [
            '#d1d5db',
            '#06b6d4',
            '#d1d5db',
        ]);
        return { width, backgroundColor };
    });

    return (
        <Animated.View
            style={[
                { height: 8, borderRadius: 4, marginHorizontal: 4 },
                style,
            ]}
        />
    );
}

export function OnboardingDots({ count, scrollX, slideWidth }: Props) {
    return (
        <View
            style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            {Array.from({ length: count }).map((_, i) => (
                <Dot key={i} index={i} scrollX={scrollX} slideWidth={slideWidth} />
            ))}
        </View>
    );
}

export default OnboardingDots;
