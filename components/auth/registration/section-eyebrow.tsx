import React from 'react';
import { Text } from '@/components/ui/text';
import { THEME_COLORS } from '@/constants/theme';

type Tone = 'default' | 'sebi' | 'profile' | 'last';

type Props = {
    children: React.ReactNode;
    tone?: Tone;
};

const TONE_COLOR: Record<Tone, string> = {
    default: THEME_COLORS[500],
    sebi: '#0d9488',
    profile: THEME_COLORS[500],
    last: '#111827',
};

export function SectionEyebrow({ children, tone = 'default' }: Props) {
    return (
        <Text
            className="text-xs font-semibold"
            style={{
                color: TONE_COLOR[tone],
                letterSpacing: 1.2,
                textTransform: 'uppercase',
            }}
        >
            {children}
        </Text>
    );
}

export default SectionEyebrow;
