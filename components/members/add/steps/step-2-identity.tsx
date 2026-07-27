import React from 'react';
import { View } from 'react-native';
import { Controller, type Control } from 'react-hook-form';

import { SectionEyebrow } from '@/components/auth/registration/section-eyebrow';
import { StepIntro } from '@/components/auth/registration/step-intro';
import { PanInput, isValidPan } from '@/components/auth/registration/pan-input';
import { AadhaarSegmentedInput } from '@/components/auth/registration/aadhaar-segmented-input';
import { InfoCallout } from '@/components/auth/registration/info-callout';

import type { AddMemberFormValues } from '../types';

type Props = {
    control: Control<AddMemberFormValues>;
    eyebrow: string;
};

export function Step2Identity({ control, eyebrow }: Props) {
    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow>{eyebrow}</SectionEyebrow>
                <StepIntro
                    title="Verify their identity"
                    subtitle="Required for KYC — used only to verify this member."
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

            <InfoCallout>
                Encrypted and used only for KYC verification.
            </InfoCallout>
        </View>
    );
}

export function isStep2Valid(values: AddMemberFormValues): boolean {
    return (
        isValidPan(values.pan ?? '') &&
        (values.aadhaarLastFour ?? '').length === 4
    );
}

export default Step2Identity;
