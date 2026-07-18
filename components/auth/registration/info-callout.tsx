import React from 'react';
import { View } from 'react-native';
import { Lock } from 'lucide-react-native';
import { Text } from '@/components/ui/text';

type Props = {
    icon?: React.ReactNode;
    children: React.ReactNode;
};

export function InfoCallout({ icon, children }: Props) {
    return (
        <View
            style={{
                backgroundColor: '#e0f2fe',
                borderRadius: 12,
                padding: 12,
                flexDirection: 'row',
                alignItems: 'flex-start',
                gap: 10,
            }}
        >
            <View style={{ marginTop: 2 }}>{icon ?? <Lock size={16} color="#0369a1" />}</View>
            <Text className="text-xs text-sky-900 flex-1">{children}</Text>
        </View>
    );
}

export default InfoCallout;
