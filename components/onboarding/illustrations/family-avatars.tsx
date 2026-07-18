import React from 'react';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';

type Avatar = { letter: string; bg: string; fg: string };

const AVATARS: Avatar[] = [
    { letter: 'S', bg: '#c8ecef', fg: '#0f766e' },
    { letter: 'P', bg: '#5eead4', fg: '#134e4a' },
    { letter: 'A', bg: '#06b6d4', fg: '#ffffff' },
];

const LABELS = ['You', 'Parents', 'Kids'];

export function FamilyAvatarsIllustration() {
    return (
        <View style={{ alignItems: 'center', gap: 14 }}>
            <View style={{ flexDirection: 'row' }}>
                {AVATARS.map((a, i) => (
                    <View
                        key={a.letter}
                        style={{
                            width: 64,
                            height: 64,
                            borderRadius: 32,
                            backgroundColor: a.bg,
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginLeft: i === 0 ? 0 : -14,
                            borderWidth: 3,
                            borderColor: '#ffffff',
                        }}
                    >
                        <Text
                            style={{
                                color: a.fg,
                                fontSize: 22,
                                fontWeight: '700',
                            }}
                        >
                            {a.letter}
                        </Text>
                    </View>
                ))}
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
                {LABELS.map((l) => (
                    <View
                        key={l}
                        style={{
                            paddingHorizontal: 12,
                            paddingVertical: 4,
                            borderRadius: 999,
                            borderWidth: 1,
                            borderColor: '#e5e7eb',
                            backgroundColor: '#ffffff',
                        }}
                    >
                        <Text style={{ fontSize: 12, color: '#374151' }}>{l}</Text>
                    </View>
                ))}
            </View>
        </View>
    );
}

export default FamilyAvatarsIllustration;
