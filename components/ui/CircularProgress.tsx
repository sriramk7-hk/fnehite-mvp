import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

interface CircularProgressProps {
  percent: number;
  text?: string;
  size: number;
  strokeWidth?: number;
  color?: string;
  bgColor?: string;
  textColor?: string;
  noText?: boolean;
}

export function CircularProgress({
  percent,
  text = "Complete",
  size,
  strokeWidth = 6,
  color,
  bgColor,
  textColor,
  noText = false,
}: CircularProgressProps) {
  const theme = useFinhiteTheme();
  const strokeColor = color ?? theme.primary;
  const trackColor = bgColor ?? theme.primarySoft;
  const labelColor = textColor ?? theme.ink;

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(100, percent));
  const strokeDashoffset = circumference * (1 - progress / 100);

  return (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${circumference},${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation="-90"
          origin={`${size / 2},${size / 2}`}
        />
      </Svg>
      <View style={[StyleSheet.absoluteFillObject, { justifyContent: "center", alignItems: "center", padding: 16 }]}>
        <Text style={{ color: labelColor, fontWeight: 'bold', fontSize: size * 0.22, textAlign: 'center' }}>{percent}%</Text>
        {!noText && <Text style={{ color: labelColor, fontSize: size * 0.12, textAlign: 'center' }}>{text}</Text>}
      </View>
    </View>
  );
}
