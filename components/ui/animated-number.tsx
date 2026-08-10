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
  decimals?: number;
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

export function AnimatedNumber({
  value,
  prefix = '',
  suffix = '',
  duration = 3000,
  decimals = 0,
  style,
  className,
  ...props
}: AnimatedNumberProps) {
  const animatedValue = useSharedValue(0);

  useEffect(() => {
    animatedValue.value = withTiming(value, { duration });
  }, [value, duration]);

  const animatedProps = useAnimatedProps(() => {
    const raw = animatedValue.value;
    const abs = Math.abs(raw);
    const sign = raw < 0 ? '-' : '';

    // Worklet-safe integer and fractional split.
    const factor = decimals > 0 ? Math.pow(10, decimals) : 1;
    const totalUnits = Math.floor(abs * factor + 0.5);
    const intPart = Math.floor(totalUnits / factor);
    const fracPart = decimals > 0 ? (totalUnits - intPart * factor) : 0;

    let intStr = intPart.toString();
    // Simple worklet-safe Indian numbering system formatter (1,23,456)
    if (intStr.length > 3) {
      const lastThree = intStr.substring(intStr.length - 3);
      const otherNumbers = intStr.substring(0, intStr.length - 3);
      intStr = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree;
    }

    let fracStr = '';
    if (decimals > 0) {
      let f = fracPart.toString();
      while (f.length < decimals) f = '0' + f;
      fracStr = '.' + f;
    }

    const formatted = `${sign}${intStr}${fracStr}`;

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
