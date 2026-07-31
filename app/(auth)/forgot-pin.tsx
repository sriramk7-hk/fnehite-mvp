import React, { useEffect, useState } from 'react';
import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { PinPad } from '@/components/pin/pin-pad';
import { useAuth } from '@/context/AuthContext';
import { usePin } from '@/context/PinContext';
import { useSendOtpMutation, useVerifyOtpMutation } from '@/hooks/useOtp';
import authConstants from '@/constants/auth';

type Phase = 'sending' | 'verify' | 'set' | 'confirm' | 'saving';

const maskEmail = (email: string): string => {
    const [name, domain] = email.split('@');
    if (!domain) return email;
    if (name.length <= 2) return `${name[0]}***@${domain}`;
    return `${name.slice(0, 2)}${'*'.repeat(Math.max(1, name.length - 2))}@${domain}`;
};

export default function ForgotPinScreen() {
    const { user } = useAuth();
    const { setPin, biometricEnabled } = usePin();
    const sendMutation = useSendOtpMutation();
    const verifyMutation = useVerifyOtpMutation();

    const email: string | undefined = user?.email;

    const [phase, setPhase] = useState<Phase>('sending');
    const [code, setCode] = useState('');
    const [firstPin, setFirstPin] = useState('');
    const [value, setValue] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [mismatch, setMismatch] = useState(false);

    // Kick off OTP send on mount
    useEffect(() => {
        if (!email) {
            setError('No email on file — please contact support.');
            return;
        }
        (async () => {
            try {
                await sendMutation.mutateAsync({ target: 'email', value: email });
                setPhase('verify');
            } catch (err: any) {
                setError(err?.message || 'Failed to send OTP');
                setPhase('verify');
            }
        })();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [email]);

    const handleVerify = async () => {
        if (code.length !== 6 || !email) return;
        setError(null);
        try {
            const res = await verifyMutation.mutateAsync({
                target: 'email',
                value: email,
                code,
            });
            if (res.verified) {
                setPhase('set');
            } else {
                setError('Wrong or expired code. Try again.');
            }
        } catch (err: any) {
            setError(err?.message || 'Verification failed');
        }
    };

    const handleResend = async () => {
        if (!email) return;
        setError(null);
        try {
            await sendMutation.mutateAsync({ target: 'email', value: email });
        } catch (err: any) {
            setError(err?.message || 'Failed to resend OTP');
        }
    };

    // Auto-advance PIN entry
    useEffect(() => {
        if (phase !== 'set' && phase !== 'confirm') return;
        if (value.length !== authConstants.PIN_LENGTH) return;

        if (phase === 'set') {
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
                    setPhase('set');
                }, 700);
                return;
            }
            (async () => {
                setPhase('saving');
                try {
                    await setPin(value, biometricEnabled);
                    router.back();
                } catch {
                    setError('Could not save PIN. Try again.');
                    setPhase('set');
                    setValue('');
                    setFirstPin('');
                }
            })();
        }
    }, [value, phase, firstPin, biometricEnabled, setPin]);

    const renderHeader = () => (
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8 }}>
            <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7} style={{ padding: 8 }}>
                <ArrowLeft color="#111827" size={24} />
            </TouchableOpacity>
        </View>
    );

    if (phase === 'sending' || phase === 'saving') {
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
                {renderHeader()}
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 }}>
                    <ActivityIndicator size="large" color="#111827" />
                    <Text style={{ color: '#6b7280' }}>
                        {phase === 'sending' ? 'Sending code…' : 'Updating your PIN…'}
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    if (phase === 'verify') {
        const canVerify = code.length === 6 && !verifyMutation.isPending;
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
                {renderHeader()}
                <View style={{ flex: 1, paddingHorizontal: 24, gap: 20 }}>
                    <View style={{ gap: 8, alignItems: 'center', marginTop: 24 }}>
                        <Mail color="#111827" size={40} />
                        <Text style={{ fontSize: 22, fontWeight: '700', color: '#111827', textAlign: 'center' }}>
                            Verify it's you
                        </Text>
                        <Text style={{ fontSize: 14, color: '#6b7280', textAlign: 'center' }}>
                            We sent a 6-digit code to {email ? maskEmail(email) : 'your email'}.
                        </Text>
                    </View>

                    <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 8 }}>
                        {Array.from({ length: 6 }).map((_, i) => (
                            <View
                                key={i}
                                style={{
                                    width: 40,
                                    height: 52,
                                    borderRadius: 10,
                                    borderWidth: 1.5,
                                    borderColor: code.length === i ? '#111827' : '#d1d5db',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <Text style={{ fontSize: 22, fontWeight: '600', color: '#111827' }}>
                                    {code[i] ?? ''}
                                </Text>
                            </View>
                        ))}
                    </View>

                    <PinPad value={code} onChange={setCode} length={6} />

                    {error ? (
                        <Text style={{ color: '#ef4444', textAlign: 'center', fontSize: 13 }}>{error}</Text>
                    ) : null}

                    <View style={{ gap: 10 }}>
                        <TouchableOpacity
                            activeOpacity={0.85}
                            disabled={!canVerify}
                            onPress={handleVerify}
                            style={{
                                paddingVertical: 14,
                                borderRadius: 999,
                                alignItems: 'center',
                                backgroundColor: canVerify ? '#111827' : '#e5e7eb',
                            }}
                        >
                            {verifyMutation.isPending ? (
                                <ActivityIndicator size="small" color="#ffffff" />
                            ) : (
                                <Text className={canVerify ? 'text-white font-semibold' : 'text-gray-500 font-semibold'}>
                                    Verify code
                                </Text>
                            )}
                        </TouchableOpacity>
                        <TouchableOpacity
                            activeOpacity={0.7}
                            onPress={handleResend}
                            disabled={sendMutation.isPending}
                            style={{ paddingVertical: 8, alignItems: 'center' }}
                        >
                            <Text style={{ color: '#2563eb', fontWeight: '600' }}>
                                {sendMutation.isPending ? 'Sending…' : 'Resend code'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>
        );
    }

    // set / confirm
    const title = phase === 'set' ? 'Set a new PIN' : 'Confirm your new PIN';
    const subtitle =
        mismatch
            ? "PINs don't match. Let's try again."
            : phase === 'set'
                ? 'Pick 4 digits you can remember.'
                : 'Re-enter the same 4 digits.';

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
            {renderHeader()}
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, gap: 28 }}>
                <View style={{ gap: 8, alignItems: 'center' }}>
                    <ShieldCheck color="#111827" size={40} />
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
