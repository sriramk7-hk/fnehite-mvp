import React from 'react';
import Svg, { Path, Circle, Text as SvgText } from 'react-native-svg';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

export function FuturePathIllustration() {
    const theme = useFinhiteTheme();

    return (
        <Svg width={230} height={200} viewBox="0 0 230 200" fill="none">
            <Path
                d="M10 170 C60 168 80 140 110 120 S180 60 222 34"
                stroke={theme.gold}
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="1 10"
            />
            <Circle cx={110} cy={120} r={4} fill={theme.gold} />
            <Circle cx={165} cy={80} r={4} fill={theme.gold} />
            <Circle cx={222} cy={34} r={6} fill={theme.coral} />
            <Circle cx={75} cy={112} r={30} fill={theme.primary} />
            <Path
                d="M45 200 c0-32 14-52 30-52s30 20 30 52"
                fill={theme.primary}
            />
            <Circle cx={112} cy={128} r={15} fill={theme.coral} />
            <Path
                d="M97 176 c0-18 7-30 15-30s15 12 15 30"
                fill={theme.coral}
            />
            <SvgText x={196} y={24} fontSize={16}>
                🎓
            </SvgText>
        </Svg>
    );
}

export default FuturePathIllustration;
