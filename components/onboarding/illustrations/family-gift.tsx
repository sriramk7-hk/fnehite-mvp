import React from 'react';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

export function FamilyGiftIllustration() {
    const theme = useFinhiteTheme();

    return (
        <Svg width={240} height={200} viewBox="0 0 240 200" fill="none">
            {/* Left figure (coral) */}
            <Circle cx={45} cy={60} r={20} fill={theme.coral} />
            <Path
                d="M25 118 c0-22 9-36 20-36s20 14 20 36"
                fill={theme.coral}
            />

            {/* Right figure (gold) */}
            <Circle cx={195} cy={60} r={20} fill={theme.gold} />
            <Path
                d="M175 118 c0-22 9-36 20-36s20 14 20 36"
                fill={theme.gold}
            />

            {/* Left gift box */}
            <Rect x={58} y={128} width={26} height={22} rx={5} fill={theme.coral} />
            <Path d="M58 136h26" stroke={theme.goldSoft} strokeWidth={4} />
            <Path d="M71 128v22" stroke={theme.goldSoft} strokeWidth={4} />

            {/* Right gift box */}
            <Rect x={158} y={128} width={26} height={22} rx={5} fill={theme.gold} />
            <Path d="M158 136h26" stroke="#ffffff" strokeWidth={4} opacity={0.7} />
            <Path d="M171 128v22" stroke="#ffffff" strokeWidth={4} opacity={0.7} />

            {/* Heart-plant stem + leaves */}
            <Path
                d="M120 178 V126"
                stroke={theme.green}
                strokeWidth={4}
                strokeLinecap="round"
            />
            <Path
                d="M120 140 c0-16-11-24-26-24 0 16 11 24 26 24Z"
                fill={theme.green}
            />
            <Path
                d="M120 152 c0-16 11-24 26-24 0 16-11 24-26 24Z"
                fill={theme.green}
                opacity={0.7}
            />

            {/* Dashed connectors */}
            <Path
                d="M84 150 q18 22 36 26M156 150q-18 22-36 26"
                stroke={theme.muted}
                strokeWidth={2}
                strokeDasharray="2 6"
                strokeLinecap="round"
            />
        </Svg>
    );
}

export default FamilyGiftIllustration;
