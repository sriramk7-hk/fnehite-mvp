import React from 'react';
import { View } from 'react-native';
import { Controller, type Control } from 'react-hook-form';
import type { RegisterObj } from '@/types/auth';
import { SectionEyebrow } from '../section-eyebrow';
import { StepIntro } from '../step-intro';
import { BankAccountFields, isBankAccountFieldsValid } from '@/components/bank-accounts/bank-account-fields';
import { TermsAcceptanceCheckbox } from '@/components/legal/terms-acceptance-checkbox';

type Props = {
    control: Control<RegisterObj>;
    defaultHolderName?: string;
};

export function Step7Bank({ control, defaultHolderName }: Props) {
    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow tone="last">Bank Account</SectionEyebrow>
                <StepIntro
                    title="Add your primary bank"
                    subtitle="Your first bank account becomes primary and is used for investments. We verify it immediately."
                />
            </View>

            <Controller
                control={control}
                name="bank"
                render={({ field: { onChange, value } }) => (
                    <BankAccountFields
                        value={value ?? { ifscCode: '', accountNumber: '', primaryAccountHolderName: '' }}
                        onChange={(patch) => onChange({ ...(value ?? {}), ...patch })}
                        defaultHolderName={defaultHolderName}
                    />
                )}
            />

            <Controller
                control={control}
                name="hasAcceptedTerms"
                render={({ field: { onChange, value } }) => (
                    <TermsAcceptanceCheckbox value={!!value} onChange={onChange} />
                )}
            />
        </View>
    );
}

export function isStep7Valid(values: RegisterObj): boolean {
    return isBankAccountFieldsValid(values.bank as any) && values.hasAcceptedTerms === true;
}

export default Step7Bank;
