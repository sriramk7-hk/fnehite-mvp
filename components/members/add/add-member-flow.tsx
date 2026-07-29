import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, useWatch } from 'react-hook-form';

import { StepHeader } from '@/components/auth/registration/step-header';
import { RegistrationStepCard } from '@/components/auth/registration/registration-step-card';
import { PrimaryActionButton } from '@/components/auth/registration/primary-action-button';
import { isMinor } from '@/utils/date';

import { Step1Personal, isStep1Valid } from './steps/step-1-personal';
import { StepAddress, isStepAddressValid } from './steps/step-address';
import { Step2Identity, isStep2Valid } from './steps/step-2-identity';
import { Step3Finances, isStep3Valid } from './steps/step-3-finances';
import { Step4Bank, isStep4Valid } from './steps/step-4-bank';
import { Step5Review } from './steps/step-5-review';
import { StepGuardian, isGuardianValid } from './steps/step-guardian';
import type { AddMemberFormValues } from './types';

type StepKey = 'personal' | 'address' | 'identity' | 'finances' | 'bank' | 'guardian' | 'review';

const ADULT_STEPS: StepKey[] = ['personal', 'address', 'identity', 'finances', 'bank', 'review'];
const MINOR_STEPS: StepKey[] = ['personal', 'address', 'identity', 'guardian', 'review'];

type Props = {
    onSubmit: (data: AddMemberFormValues) => void;
    submitting?: boolean;
};

export function AddMemberFlow({ onSubmit, submitting = false }: Props) {
    const router = useRouter();
    const [index, setIndex] = useState(0);

    const { control, handleSubmit, setValue, getValues } = useForm<AddMemberFormValues>({
        mode: 'onChange',
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            mobileNumber: '',
            birthday: '',
            gender: '',
            pan: '',
            aadhaarLastFour: '',
            emailVerificationToken: '',
            mobileVerificationToken: '',
            employmentStatus: '',
            occupation: '',
            wealthSource: '',
            annualIncome: '',
            politicallyExposed: '',
            nominee: {
                name: '',
                relationship: '',
                dateOfBirth: '',
                pan: '',
                guardianName: '',
                guardianPan: '',
            },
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
        },
    });

    const values = useWatch({ control }) as AddMemberFormValues;
    const minor = isMinor(values.birthday ?? '');
    const steps = minor ? MINOR_STEPS : ADULT_STEPS;
    const total = steps.length;

    const safeIndex = Math.min(index, total - 1);
    const currentKey = steps[safeIndex];
    const isLast = safeIndex === total - 1;

    const canContinue = useMemo(() => {
        switch (currentKey) {
            case 'personal':
                return isStep1Valid(values);
            case 'address':
                return isStepAddressValid(values);
            case 'identity':
                return isStep2Valid(values);
            case 'finances':
                return isStep3Valid(values);
            case 'bank':
                return isStep4Valid(values);
            case 'guardian':
                return isGuardianValid(values);
            case 'review':
                return true;
        }
    }, [currentKey, values]);

    const derivedHolder = `${values.firstName ?? ''} ${values.lastName ?? ''}`.trim();

    const submit = (data: AddMemberFormValues) => {
        const payload: AddMemberFormValues = { ...data };
        if (payload.gender === 'other') {
            (payload as any).gender = 'transgender';
        }
        if (!minor) {
            payload.nominee = {
                name: '',
                relationship: '',
                dateOfBirth: '',
                pan: '',
                guardianName: '',
                guardianPan: '',
            };
        } else {
            payload.bank = {
                ifscCode: '',
                accountNumber: '',
                primaryAccountHolderName: '',
                bankName: '',
                branchName: '',
            };
        }
        onSubmit(payload);
    };

    const jumpToStep = (key: StepKey) => {
        const target = steps.indexOf(key);
        if (target >= 0) setIndex(target);
    };

    const handleNext = () => {
        if (!isLast) {
            setIndex((i) => Math.min(total - 1, i + 1));
            return;
        }
        handleSubmit(submit)();
    };

    const handleBack = () => {
        if (safeIndex === 0) {
            if (router.canGoBack()) router.back();
            return;
        }
        setIndex((i) => Math.max(0, i - 1));
    };

    const stepLabel = STEP_LABEL[currentKey](safeIndex + 1);

    return (
        <View style={{ gap: 16 }}>
            <StepHeader step={safeIndex + 1} total={total} onBack={handleBack} />

            <RegistrationStepCard>
                <View style={{ gap: 20 }}>
                    {currentKey === 'personal' && (
                        <Step1Personal control={control} setValue={setValue} eyebrow={stepLabel} />
                    )}
                    {currentKey === 'address' && (
                        <StepAddress
                            control={control}
                            eyebrow={stepLabel}
                            setValue={setValue as any}
                            getValues={getValues}
                        />
                    )}
                    {currentKey === 'identity' && (
                        <Step2Identity control={control} eyebrow={stepLabel} />
                    )}
                    {currentKey === 'finances' && (
                        <Step3Finances control={control} eyebrow={stepLabel} />
                    )}
                    {currentKey === 'bank' && (
                        <Step4Bank
                            control={control}
                            eyebrow={stepLabel}
                            defaultHolderName={derivedHolder}
                        />
                    )}
                    {currentKey === 'guardian' && (
                        <StepGuardian control={control} eyebrow={stepLabel} />
                    )}
                    {currentKey === 'review' && (
                        <Step5Review
                            values={values}
                            minor={minor}
                            eyebrow={stepLabel}
                            onEdit={jumpToStep}
                        />
                    )}

                    <PrimaryActionButton
                        label={isLast ? 'Add member' : 'Continue'}
                        onPress={handleNext}
                        disabled={!canContinue}
                        loading={submitting && isLast}
                    />
                </View>
            </RegistrationStepCard>
        </View>
    );
}

const STEP_LABEL: Record<StepKey, (n: number) => string> = {
    personal: (n) => `ADD MEMBER · STEP ${n}`,
    address: (n) => `ADD MEMBER · STEP ${n} · ADDRESS`,
    identity: (n) => `ADD MEMBER · STEP ${n}`,
    finances: (n) => `ADD MEMBER · STEP ${n} · KYC REQUIRED BY SEBI`,
    bank: (n) => `ADD MEMBER · STEP ${n}`,
    guardian: (n) => `ADD MEMBER · STEP ${n}`,
    review: (n) => `ADD MEMBER · STEP ${n} · REVIEW`,
};

export default AddMemberFlow;
