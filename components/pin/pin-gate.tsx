import React from 'react';
import { StyleSheet, View } from 'react-native';
import { usePathname } from 'expo-router';
import { usePin } from '@/context/PinContext';
import { useAuth } from '@/context/AuthContext';
import { PinSetupScreen } from '@/components/pin/pin-setup-screen';
import { PinUnlockScreen } from '@/components/pin/pin-unlock-screen';

export function PinGate() {
    const { isLoggedIn, isLoading } = useAuth();
    const { status } = usePin();
    const pathname = usePathname();

    if (!isLoggedIn || isLoading) return null;
    if (status === 'unknown' || status === 'unlocked') return null;

    // Let the forgot-pin flow render underneath — user is still locked but needs to reach it.
    if (pathname?.includes('forgot-pin')) return null;

    return (
        <View style={StyleSheet.absoluteFill} pointerEvents="auto">
            {status === 'not-set' ? <PinSetupScreen /> : <PinUnlockScreen />}
        </View>
    );
}

export default PinGate;
