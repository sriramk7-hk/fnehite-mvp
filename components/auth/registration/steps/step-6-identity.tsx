import React from 'react';
import { View } from 'react-native';
import { Controller, type Control } from 'react-hook-form';
import type { RegisterObj } from '@/types/auth';
import { SectionEyebrow } from '../section-eyebrow';
import { StepIntro } from '../step-intro';
import { PanInput, isValidPan } from '../pan-input';
import { AadhaarSegmentedInput } from '../aadhaar-segmented-input';
import { PasswordInput } from '../password-input';
import { PasswordStrengthChips, evaluatePassword } from '../password-strength-chips';
import { InfoCallout } from '../info-callout';

type Props = {
    control: Control<RegisterObj>;
};

export function Step6Identity({ control }: Props) {
    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow tone="last">Last Step</SectionEyebrow>
                <StepIntro
                    title="Secure your account"
                    subtitle="PAN and Aadhaar verify your identity for investing — required once, encrypted always."
                />
            </View>

            <Controller
                control={control}
                name="pan"
                render={({ field: { onChange, value } }) => (
                    <PanInput value={value} onChange={onChange} />
                )}
            />

            <Controller
                control={control}
                name="aadhaarLastFour"
                render={({ field: { onChange, value } }) => (
                    <AadhaarSegmentedInput value={value} onChange={onChange} />
                )}
            />

            <View style={{ gap: 10 }}>
                <Controller
                    control={control}
                    name="password"
                    render={({ field: { onChange, value } }) => (
                        <>
                            <PasswordInput value={value} onChange={onChange} />
                            <PasswordStrengthChips password={value ?? ''} />
                        </>
                    )}
                />
            </View>

            <InfoCallout>
                Encrypted & used only for KYC verification with SEBI-registered intermediaries.
            </InfoCallout>
        </View>
    );
}

export function isStep6Valid(values: RegisterObj): boolean {
    const checks = evaluatePassword(values.password ?? '');
    return (
        isValidPan(values.pan ?? '') &&
        (values.aadhaarLastFour ?? '').length === 4 &&
        checks.length &&
        checks.uppercase
    );
}

export default Step6Identity;
