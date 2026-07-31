import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Fingerprint, ScanFace, ShieldCheck } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { PinPad } from '@/components/pin/pin-pad';
import { usePin } from '@/context/PinContext';
import { useBiometric } from '@/hooks/use-biometric';
import authConstants from '@/constants/auth';

export function PinUnlockScreen() {
    const { unlockWithPin, markUnlockedByBiometric, biometricEnabled, attemptsLeft } = usePin();
    const { available: bioAvailable, kind: bioKind, ready: bioReady, authenticate } = useBiometric();

    const [value, setValue] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [checking, setChecking] = useState(false);
    const bioAutoPromptedRef = useRef(false);

    const canUseBiometric = biometricEnabled && bioAvailable;

    const runBiometric = useCallback(async () => {
        if (!canUseBiometric) return;
        const ok = await authenticate('Unlock FINHITE');
        if (ok) markUnlockedByBiometric();
    }, [canUseBiometric, authenticate, markUnlockedByBiometric]);

    // Auto-prompt biometric on mount (once)
    useEffect(() => {
        if (!bioReady || bioAutoPromptedRef.current) return;
        if (!canUseBiometric) return;
        bioAutoPromptedRef.current = true;
        void runBiometric();
    }, [bioReady, canUseBiometric, runBiometric]);

    // Auto-submit at 4 digits
    useEffect(() => {
        if (value.length !== authConstants.PIN_LENGTH || checking) return;
        (async () => {
            setChecking(true);
            const res = await unlockWithPin(value);
            if (!res.ok) {
                if (res.lockedOut) {
                    setError('Too many wrong attempts. Signing you out…');
                } else {
                    setError(
                        `Wrong PIN. ${res.attemptsLeft} attempt${res.attemptsLeft === 1 ? '' : 's'} left.`,
                    );
                }
                setTimeout(() => {
                    setValue('');
                    setChecking(false);
                }, 500);
            } else {
                setChecking(false);
            }
        })();
    }, [value, checking, unlockWithPin]);

    const onForgot = () => {
        router.push('/(auth)/forgot-pin');
    };

    const BioIcon = bioKind === 'face' ? ScanFace : Fingerprint;

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, gap: 28 }}>
                <View style={{ gap: 8, alignItems: 'center' }}>
                    <ShieldCheck color="#111827" size={40} />
                    <Text style={{ fontSize: 22, fontWeight: '700', color: '#111827', textAlign: 'center' }}>
                        Enter your PIN
                    </Text>
                    <Text
                        style={{
                            fontSize: 14,
                            color: error ? '#ef4444' : '#6b7280',
                            textAlign: 'center',
                            minHeight: 20,
                        }}
                    >
                        {error ?? 'Unlock to continue to your account.'}
                    </Text>
                </View>

                {checking ? (
                    <ActivityIndicator size="small" color="#111827" />
                ) : null}

                <PinPad
                    value={value}
                    onChange={setValue}
                    error={!!error}
                    disabled={checking}
                    leftAction={
                        canUseBiometric ? (
                            <TouchableOpacity
                                activeOpacity={0.7}
                                onPress={runBiometric}
                                style={{
                                    width: 56,
                                    height: 56,
                                    borderRadius: 28,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <BioIcon color="#111827" size={28} />
                            </TouchableOpacity>
                        ) : null
                    }
                />

                <TouchableOpacity onPress={onForgot} activeOpacity={0.7}>
                    <Text style={{ color: '#2563eb', fontWeight: '600', fontSize: 14 }}>
                        Forgot PIN?
                    </Text>
                </TouchableOpacity>

                <Text style={{ fontSize: 12, color: '#9ca3af' }}>
                    Attempts remaining: {attemptsLeft}
                </Text>
            </View>
        </SafeAreaView>
    );
}

export default PinUnlockScreen;
