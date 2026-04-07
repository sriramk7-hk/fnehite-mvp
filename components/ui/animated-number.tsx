import React, { useEffect } from 'react';
import { TextProps } from 'react-native';
import Animated, {
  useSharedValue,
  useDerivedValue,
  withTiming,
  useAnimatedProps
} from 'react-native-reanimated';
import { TextInput } from 'react-native';

interface AnimatedNumberProps extends TextProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

export function AnimatedNumber({
  value,
  prefix = '',
  suffix = '',
  duration = 3000,
  style,
  className,
  ...props
}: AnimatedNumberProps) {
  const animatedValue = useSharedValue(0);

  useEffect(() => {
    animatedValue.value = withTiming(value, { duration });
  }, [value, duration]);

  const animatedProps = useAnimatedProps(() => {
    const num = Math.floor(animatedValue.value);
    let formatted = num.toString();

    // Simple worklet-safe Indian numbering system formatter (1,23,456)
    if (formatted.length > 3) {
      const lastThree = formatted.substring(formatted.length - 3);
      const otherNumbers = formatted.substring(0, formatted.length - 3);
      formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree;
    }

    return {
      text: `${prefix}${formatted}${suffix}`,
      defaultValue: `${prefix}${formatted}${suffix}`,
    } as any;
  });

  return (
    <AnimatedTextInput
      underlineColorAndroid="transparent"
      editable={false}
      value={`${prefix}${value}${suffix}`}
      style={style}
      className={className}
      {...{ animatedProps }}
    />
  );
}
