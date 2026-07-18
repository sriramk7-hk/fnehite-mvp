import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Check } from 'lucide-react-native';
import { Text } from '@/components/ui/text';

export type PasswordChecks = {
    length: boolean;
    number: boolean;
    symbol: boolean;
    uppercase: boolean;
};

export function evaluatePassword(pw: string): PasswordChecks {
    return {
        length: pw.length >= 8,
        number: /[0-9]/.test(pw),
        symbol: /[^A-Za-z0-9]/.test(pw),
        uppercase: /[A-Z]/.test(pw),
    };
}

type Props = {
    password: string;
    onValidChange?: (valid: boolean) => void;
};

export function PasswordStrengthChips({ password, onValidChange }: Props) {
    const checks = evaluatePassword(password);

    useEffect(() => {
        onValidChange?.(checks.length && checks.uppercase);
    }, [checks.length, checks.uppercase, onValidChange]);

    const chips: { label: string; met: boolean }[] = [
        { label: '8+ characters', met: checks.length },
        { label: 'Number', met: checks.number },
        { label: 'Symbol', met: checks.symbol },
    ];

    return (
        <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
            {chips.map((chip) => (
                <View
                    key={chip.label}
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 4,
                    }}
                >
                    {chip.met ? (
                        <Check size={14} color="#10b981" />
                    ) : (
                        <View
                            style={{
                                width: 10,
                                height: 10,
                                borderRadius: 5,
                                borderWidth: 1,
                                borderColor: '#cbd5e1',
                            }}
                        />
                    )}
                    <Text
                        className={chip.met ? 'text-xs text-emerald-600 font-semibold' : 'text-xs text-gray-400'}
                    >
                        {chip.label}
                    </Text>
                </View>
            ))}
        </View>
    );
}

export default PasswordStrengthChips;
