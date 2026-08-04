import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { OnboardingFlow } from '@/components/onboarding/onboarding-flow';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';
import storage from '@/utils/storage';
import authConstants from '@/constants/auth';

export default function Onboarding() {
    const theme = useFinhiteTheme();
    const markSeen = () => storage.setItem(authConstants.ONBOARDING_SEEN, true);

    const handleSkip = async () => {
        await markSeen();
        router.replace('/(auth)/landing-page');
    };

    const handleCreateAccount = async () => {
        await markSeen();
        router.replace('/(auth)/register');
    };

    const handleLogin = async () => {
        await markSeen();
        router.replace('/(auth)/login');
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }} edges={['top', 'bottom']}>
            <View style={{ flex: 1 }}>
                <OnboardingFlow
                    onSkip={handleSkip}
                    onCreateAccount={handleCreateAccount}
                    onLogin={handleLogin}
                />
            </View>
        </SafeAreaView>
    );
}
