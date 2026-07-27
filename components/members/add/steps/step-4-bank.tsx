import React from 'react';
import { View } from 'react-native';
import { Controller, type Control } from 'react-hook-form';

import { SectionEyebrow } from '@/components/auth/registration/section-eyebrow';
import { StepIntro } from '@/components/auth/registration/step-intro';
import {
    BankAccountFields,
    isBankAccountFieldsValid,
} from '@/components/bank-accounts/bank-account-fields';

import type { AddMemberFormValues } from '../types';

type Props = {
    control: Control<AddMemberFormValues>;
    eyebrow: string;
    defaultHolderName?: string;
};

export function Step4Bank({ control, eyebrow, defaultHolderName }: Props) {
    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow>{eyebrow}</SectionEyebrow>
                <StepIntro
                    title="Their primary bank account"
                    subtitle="Used to settle redemptions and payouts."
                />
            </View>

            <Controller
                control={control}
                name="bank"
                render={({ field: { onChange, value } }) => (
                    <BankAccountFields
                        value={value ?? {
                            ifscCode: '',
                            accountNumber: '',
                            primaryAccountHolderName: '',
                        }}
                        onChange={(patch) => onChange({ ...(value ?? {}), ...patch })}
                        defaultHolderName={defaultHolderName}
                    />
                )}
            />
        </View>
    );
}

export function isStep4Valid(values: AddMemberFormValues): boolean {
    return isBankAccountFieldsValid(values.bank as any);
}

export default Step4Bank;
