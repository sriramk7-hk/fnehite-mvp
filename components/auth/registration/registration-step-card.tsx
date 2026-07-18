import React from 'react';
import { View } from 'react-native';

type Props = {
    children: React.ReactNode;
    className?: string;
};

export function RegistrationStepCard({ children, className = '' }: Props) {
    return (
        <View
            className={className}
            style={{
                backgroundColor: '#ffffff',
                borderRadius: 20,
                padding: 20,
                shadowColor: '#0f172a',
                shadowOpacity: 0.05,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 4 },
                elevation: 2,
            }}
        >
            {children}
        </View>
    );
}

export default RegistrationStepCard;
