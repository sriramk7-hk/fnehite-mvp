import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
import { ShieldCheck } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { FloatingLabelInput } from '@/components/auth/registration/floating-label-input';
import { useSendOtpMutation, useVerifyOtpMutation } from '@/hooks/useOtp';

const VERIFIED_GREEN = '#059669';

const formatRelative = (ts: number): string => {
    const s = Math.floor((Date.now() - ts) / 1000);
    if (s < 45) return 'just now';
    const m = Math.floor(s / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
};

type Target = 'email' | 'phone';

type Props = {
    target: Target;
    label: string;
    value: string;
    onChangeText: (v: string) => void;
    isd?: string;
    onVerified: (token: string) => void;
    onInvalidated: () => void;
    isValueValid: boolean;
    placeholder?: string;
};

type FieldState = 'idle' | 'sending' | 'awaitingCode' | 'verifying' | 'verified';

const COOLDOWN_SECONDS = 30;

export function OtpVerifyField({
    target,
    label,
    value,
    onChangeText,
    isd,
    onVerified,
    onInvalidated,
    isValueValid,
    placeholder,
}: Props) {
    const [state, setState] = useState<FieldState>('idle');
    const [code, setCode] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [cooldown, setCooldown] = useState(0);
    const cooldownRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const [verifiedAt, setVerifiedAt] = useState<number | null>(null);
    const [, setTick] = useState(0);

    useEffect(() => {
        if (state !== 'verified' || verifiedAt === null) return;
        const t = setInterval(() => setTick((n) => n + 1), 30_000);
        return () => clearInterval(t);
    }, [state, verifiedAt]);

    const sendMutation = useSendOtpMutation();
    const verifyMutation = useVerifyOtpMutation();

    const clearCooldown = () => {
        if (cooldownRef.current) {
            clearInterval(cooldownRef.current);
            cooldownRef.current = null;
        }
    };

    const startCooldown = useCallback(() => {
        clearCooldown();
        setCooldown(COOLDOWN_SECONDS);
        cooldownRef.current = setInterval(() => {
            setCooldown((c) => {
                if (c <= 1) {
                    clearCooldown();
                    return 0;
                }
                return c - 1;
            });
        }, 1000);
    }, []);

    useEffect(() => () => clearCooldown(), []);

    const invalidate = useCallback(() => {
        setState('idle');
        setCode('');
        setError(null);
        setCooldown(0);
        setVerifiedAt(null);
        clearCooldown();
        onInvalidated();
    }, [onInvalidated]);

    const handleValueChange = (v: string) => {
        onChangeText(v);
        if (state !== 'idle') invalidate();
    };

    const canGetOtp = state === 'idle' && isValueValid;

    const handleSend = async () => {
        if (!canGetOtp && state !== 'awaitingCode') return;
        setError(null);
        setState('sending');
        try {
            await sendMutation.mutateAsync({
                target,
                value,
                ...(isd ? { isd } : {}),
            });
            setState('awaitingCode');
            startCooldown();
        } catch (err: any) {
            setError(err?.message || 'Failed to send code');
            setState(state === 'awaitingCode' ? 'awaitingCode' : 'idle');
        }
    };

    const handleVerify = async () => {
        if (code.length !== 6) return;
        setError(null);
        setState('verifying');
        try {
            const res = await verifyMutation.mutateAsync({
                target,
                value,
                ...(isd ? { isd } : {}),
                code,
            });
            if (res.verified && res.verificationToken) {
                setState('verified');
                setVerifiedAt(Date.now());
                clearCooldown();
                onVerified(res.verificationToken);
            } else {
                setError('Verification failed');
                setState('awaitingCode');
            }
        } catch (err: any) {
            setError(err?.message || 'Verification failed');
            setState('awaitingCode');
        }
    };

    const renderValueInput = () => {
        const disabled = state === 'awaitingCode' || state === 'verifying' || state === 'verified' || state === 'sending';
        const dimmed = disabled && state !== 'verified';

        if (target === 'phone') {
            return (
                <View pointerEvents={disabled ? 'none' : 'auto'} style={{ opacity: dimmed ? 0.7 : 1 }}>
                    <FloatingLabelInput
                        label={label}
                        value={value}
                        onChangeText={handleValueChange}
                        keyboardType="number-pad"
                        placeholder={placeholder ?? '98765 43210'}
                        maxLength={10}
                        editable={!disabled}
                        leftSlot={
                            <View style={{ paddingRight: 10, borderRightWidth: 1, borderRightColor: '#e5e7eb' }}>
                                <Text className="text-base text-gray-900">+91</Text>
                            </View>
                        }
                    />
                </View>
            );
        }

        return (
            <View pointerEvents={disabled ? 'none' : 'auto'} style={{ opacity: dimmed ? 0.7 : 1 }}>
                <FloatingLabelInput
                    label={label}
                    value={value}
                    onChangeText={handleValueChange}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    placeholder={placeholder ?? 'name@example.com'}
                    editable={!disabled}
                />
            </View>
        );
    };

    const renderVerifiedReceipt = () => (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: 2 }}>
            <ShieldCheck color={VERIFIED_GREEN} size={16} />
            <Text className="text-xs font-semibold" style={{ color: VERIFIED_GREEN }}>
                {target === 'phone' ? 'Verified via SMS OTP' : 'Verified via OTP'}
            </Text>
            {verifiedAt !== null ? (
                <>
                    <Text className="text-xs text-gray-400">·</Text>
                    <Text className="text-xs text-gray-400">{formatRelative(verifiedAt)}</Text>
                </>
            ) : null}
        </View>
    );

    const renderActionRow = () => {
        if (state === 'verified') {
            return renderVerifiedReceipt();
        }

        if (state === 'idle' || state === 'sending') {
            const sending = state === ('sending' as FieldState);
            return (
                <TouchableOpacity
                    activeOpacity={0.85}
                    disabled={!canGetOtp || sending}
                    onPress={handleSend}
                    style={{
                        alignSelf: 'flex-start',
                        paddingVertical: 10,
                        paddingHorizontal: 18,
                        borderRadius: 999,
                        backgroundColor: canGetOtp ? '#111827' : '#e5e7eb',
                    }}
                >
                    {sending ? (
                        <ActivityIndicator color="#ffffff" size="small" />
                    ) : (
                        <Text className={canGetOtp ? 'text-white text-sm font-semibold' : 'text-gray-500 text-sm font-semibold'}>
                            Get OTP
                        </Text>
                    )}
                </TouchableOpacity>
            );
        }

        // awaitingCode or verifying
        const canVerify = code.length === 6 && state !== 'verifying';
        const canResend = cooldown === 0 && state !== 'verifying';
        return (
            <View style={{ gap: 10 }}>
                <FloatingLabelInput
                    label="Enter 6-digit code"
                    value={code}
                    onChangeText={(v) => setCode(v.replace(/[^0-9]/g, '').slice(0, 6))}
                    keyboardType="number-pad"
                    placeholder="123456"
                    maxLength={6}
                    editable={state !== 'verifying'}
                />
                <View style={{ flexDirection: 'row', gap: 10 }}>
                    <TouchableOpacity
                        activeOpacity={0.85}
                        disabled={!canVerify}
                        onPress={handleVerify}
                        style={{
                            flex: 1,
                            paddingVertical: 12,
                            borderRadius: 999,
                            alignItems: 'center',
                            backgroundColor: canVerify ? '#111827' : '#e5e7eb',
                        }}
                    >
                        {state === 'verifying' ? (
                            <ActivityIndicator color="#ffffff" size="small" />
                        ) : (
                            <Text className={canVerify ? 'text-white font-semibold' : 'text-gray-500 font-semibold'}>
                                Verify
                            </Text>
                        )}
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={0.85}
                        disabled={!canResend}
                        onPress={handleSend}
                        style={{
                            flex: 1,
                            paddingVertical: 12,
                            borderRadius: 999,
                            alignItems: 'center',
                            backgroundColor: '#ffffff',
                            borderWidth: 1,
                            borderColor: canResend ? '#111827' : '#e5e7eb',
                        }}
                    >
                        <Text className={canResend ? 'text-gray-900 font-semibold' : 'text-gray-400 font-semibold'}>
                            {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend OTP'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <View style={{ gap: 12 }}>
            {renderValueInput()}
            {renderActionRow()}
            {error ? <Text className="text-xs text-red-500 ml-1">{error}</Text> : null}
        </View>
    );
}

export default OtpVerifyField;
