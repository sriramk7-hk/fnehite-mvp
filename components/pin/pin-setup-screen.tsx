import React, { useEffect, useState } from 'react';
import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ShieldCheck } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { PinPad } from '@/components/pin/pin-pad';
import { usePin } from '@/context/PinContext';
import { useBiometric } from '@/hooks/use-biometric';
import authConstants from '@/constants/auth';

type Phase = 'enter' | 'confirm' | 'biometric-prompt' | 'saving';

export function PinSetupScreen() {
    const { setPin } = usePin();
    const { available: bioAvailable, kind: bioKind, ready: bioReady } = useBiometric();

    const [phase, setPhase] = useState<Phase>('enter');
    const [firstPin, setFirstPin] = useState('');
    const [value, setValue] = useState('');
    const [mismatch, setMismatch] = useState(false);

    // Auto-advance when 4 digits entered
    useEffect(() => {
        if (value.length !== authConstants.PIN_LENGTH) return;

        if (phase === 'enter') {
            setFirstPin(value);
            setValue('');
            setPhase('confirm');
            return;
        }

        if (phase === 'confirm') {
            if (value !== firstPin) {
                setMismatch(true);
                setTimeout(() => {
                    setMismatch(false);
                    setValue('');
                    setFirstPin('');
                    setPhase('enter');
                }, 700);
                return;
            }
            // Match — next step: biometric prompt (if hardware) or save
            if (bioAvailable) {
                setPhase('biometric-prompt');
            } else {
                void save(false);
            }
        }
    }, [value, phase, firstPin, bioAvailable]);

    const save = async (enableBiometric: boolean) => {
        setPhase('saving');
        try {
            await setPin(firstPin, enableBiometric);
        } catch {
            // Roll back — start over
            setFirstPin('');
            setValue('');
            setPhase('enter');
        }
    };

    const bioLabel =
        bioKind === 'face' ? 'Face ID' : bioKind === 'iris' ? 'Iris Unlock' : 'Fingerprint';

    if (phase === 'saving' || !bioReady) {
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff', alignItems: 'center', justifyContent: 'center' }}>
                <ActivityIndicator size="large" color="#111827" />
            </SafeAreaView>
        );
    }

    if (phase === 'biometric-prompt') {
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, gap: 20 }}>
                    <ShieldCheck color="#111827" size={56} />
                    <Text style={{ fontSize: 22, fontWeight: '700', color: '#111827', textAlign: 'center' }}>
                        Enable {bioLabel}?
                    </Text>
                    <Text style={{ fontSize: 14, color: '#6b7280', textAlign: 'center', lineHeight: 20 }}>
                        Unlock FINHITE faster using {bioLabel}. Your PIN still works as a fallback.
                    </Text>

                    <View style={{ width: '100%', gap: 12, marginTop: 12 }}>
                        <TouchableOpacity
                            activeOpacity={0.85}
                            onPress={() => save(true)}
                            style={{
                                paddingVertical: 14,
                                borderRadius: 999,
                                alignItems: 'center',
                                backgroundColor: '#111827',
                            }}
                        >
                            <Text className="text-white font-semibold">Enable {bioLabel}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            activeOpacity={0.85}
                            onPress={() => save(false)}
                            style={{
                                paddingVertical: 14,
                                borderRadius: 999,
                                alignItems: 'center',
                                borderWidth: 1,
                                borderColor: '#d1d5db',
                            }}
                        >
                            <Text className="text-gray-900 font-semibold">Not now</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>
        );
    }

    const title = phase === 'enter' ? 'Create a 4-digit PIN' : 'Confirm your PIN';
    const subtitle =
        mismatch
            ? "PINs don't match. Let's try again."
            : phase === 'enter'
                ? "You'll use this every time you open the app."
                : 'Re-enter the same 4 digits.';

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, gap: 28 }}>
                <View style={{ gap: 8, alignItems: 'center' }}>
                    <Text style={{ fontSize: 22, fontWeight: '700', color: '#111827', textAlign: 'center' }}>
                        {title}
                    </Text>
                    <Text style={{ fontSize: 14, color: mismatch ? '#ef4444' : '#6b7280', textAlign: 'center' }}>
                        {subtitle}
                    </Text>
                </View>
                <PinPad value={value} onChange={setValue} error={mismatch} />
            </View>
        </SafeAreaView>
    );
}

export default PinSetupScreen;
