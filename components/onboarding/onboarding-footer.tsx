import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text } from '@/components/ui/text';
import { PrimaryActionButton } from '@/components/auth/registration/primary-action-button';

type Props = {
    isLast: boolean;
    onNext: () => void;
    onCreateAccount: () => void;
    onLogin: () => void;
};

export function OnboardingFooter({ isLast, onNext, onCreateAccount, onLogin }: Props) {
    return (
        <View style={{ gap: 12, paddingHorizontal: 20 }}>
            <PrimaryActionButton
                label={isLast ? 'Create account' : 'Next'}
                onPress={isLast ? onCreateAccount : onNext}
            />
            {isLast ? (
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: 4,
                    }}
                >
                    <Text style={{ fontSize: 14, color: '#6b7280' }}>
                        Already have an account?
                    </Text>
                    <TouchableOpacity onPress={onLogin} hitSlop={8} activeOpacity={0.7}>
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '600',
                                color: '#111827',
                            }}
                        >
                            Log in
                        </Text>
                    </TouchableOpacity>
                </View>
            ) : null}
        </View>
    );
}

export default OnboardingFooter;
