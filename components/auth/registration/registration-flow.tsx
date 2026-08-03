import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, useWatch } from 'react-hook-form';
import type { RegisterObj } from '@/types/auth';
import { StepHeader } from './step-header';
import { RegistrationStepCard } from './registration-step-card';
import { PrimaryActionButton } from './primary-action-button';
import { Step1Personal, isStep1Valid } from './steps/step-1-personal';
import { StepAddress, isStepAddressValid } from './steps/step-address';
import { Step2Finances, isStep2Valid } from './steps/step-2-finances';
import { Step3Experience, isStep3Valid } from './steps/step-3-experience';
import { Step4Horizon, isStep4Valid } from './steps/step-4-horizon';
import { Step5Risk, isStep5Valid } from './steps/step-5-risk';
import { Step6Identity, isStep6Valid } from './steps/step-6-identity';
import { Step7Bank, isStep7Valid } from './steps/step-7-bank';

const TOTAL_STEPS = 8;

const STEP_VALIDATORS = [
    isStep1Valid,
    isStepAddressValid,
    isStep2Valid,
    isStep3Valid,
    isStep4Valid,
    isStep5Valid,
    isStep6Valid,
    isStep7Valid,
];

type Props = {
    onSubmit: (data: RegisterObj) => void;
    submitting?: boolean;
};

export function RegistrationFlow({ onSubmit, submitting = false }: Props) {
    const router = useRouter();
    const [page, setPage] = useState(1);

    const { control, handleSubmit, setValue, getValues } = useForm<RegisterObj>({
        mode: 'onChange',
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            mobileNumber: '',
            birthday: '',
            gender: '',
            employmentStatus: '',
            occupation: '',
            wealthSource: '',
            annualIncome: '',
            politicallyExposed: '',
            investingExperience: '',
            investingTimeline: '',
            riskTolerance: '',
            pan: '',
            aadhaarLastFour: '',
            password: '',
            emailVerificationToken: '',
            mobileVerificationToken: '',
            bank: {
                ifscCode: '',
                accountNumber: '',
                primaryAccountHolderName: '',
                bankName: '',
                branchName: '',
            },
            address: {
                addressLine1: '',
                addressLine2: '',
                city: '',
                state: '',
                country: '',
                countryCode: '',
                postalCode: '',
                natureOfAddress: '',
            },
            hasAcceptedTerms: false,
        },
    });

    const values = useWatch({ control }) as RegisterObj;
    const isLast = page === TOTAL_STEPS;
    const currentValidator = STEP_VALIDATORS[page - 1];
    const canContinue = currentValidator ? currentValidator(values) : false;
    const derivedHolder = `${values.firstName ?? ''} ${values.lastName ?? ''}`.trim();

    const submit = (data: RegisterObj) => {
        const gender = data.gender === 'other' ? 'transgender' : data.gender;
        const termsAcceptedAt = data.hasAcceptedTerms ? new Date().toISOString() : undefined;
        onSubmit({ ...data, gender, termsAcceptedAt });
    };

    const handleNext = () => {
        if (!isLast) {
            setPage((p) => Math.min(TOTAL_STEPS, p + 1));
            return;
        }
        handleSubmit(submit)();
    };

    const handleBack = () => {
        if (page === 1) {
            router.replace('/(auth)/login');
            return;
        }
        setPage((p) => Math.max(1, p - 1));
    };

    return (
        <View style={{ gap: 16 }}>
            <StepHeader step={page} total={TOTAL_STEPS} onBack={handleBack} />

            <RegistrationStepCard>
                <View style={{ gap: 20 }}>
                    {page === 1 && <Step1Personal control={control} setValue={setValue} />}
                    {page === 2 && (
                        <StepAddress
                            control={control}
                            setValue={setValue as any}
                            getValues={getValues}
                        />
                    )}
                    {page === 3 && <Step2Finances control={control} />}
                    {page === 4 && <Step3Experience control={control} />}
                    {page === 5 && <Step4Horizon control={control} />}
                    {page === 6 && <Step5Risk control={control} />}
                    {page === 7 && <Step6Identity control={control} />}
                    {page === 8 && <Step7Bank control={control} defaultHolderName={derivedHolder} />}

                    <PrimaryActionButton
                        label={isLast ? 'Create my account' : 'Continue'}
                        onPress={handleNext}
                        disabled={!canContinue}
                        loading={submitting && isLast}
                    />
                </View>
            </RegistrationStepCard>
        </View>
    );
}

export default RegistrationFlow;
