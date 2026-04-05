import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { THEME_COLORS } from '@/constants/theme';

interface CircularProgressProps {
  percent: number; // 0-100
  text?: string;
  size: number; // diameter in px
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
  color = THEME_COLORS[500],
  bgColor = THEME_COLORS[50],
  textColor = '#1e293b',
  noText = false
}: CircularProgressProps) {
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
          stroke={bgColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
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
        <Text style={{ color: textColor, fontWeight: 'bold', fontSize: size * 0.22, textAlign: 'center' }}>{percent}%</Text>
        {!noText && <Text style={{ color: textColor, fontSize: size * 0.12, textAlign: 'center' }}>{text}</Text>}
      </View>
    </View>
  );
}
