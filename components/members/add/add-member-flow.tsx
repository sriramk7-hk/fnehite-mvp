import React, { useMemo, useState } from 'react';
import { View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, useWatch } from 'react-hook-form';

import { Text } from '@/components/ui/text';
import { StepHeader } from '@/components/auth/registration/step-header';
import { RegistrationStepCard } from '@/components/auth/registration/registration-step-card';
import { PrimaryActionButton } from '@/components/auth/registration/primary-action-button';
import { isMinor } from '@/utils/date';

import { Step1Personal, isStep1Valid } from './steps/step-1-personal';
import { Step1PersonalMinorOnly, isStep1MinorOnlyValid } from './steps/step-1-personal-minor-only';
import { StepAddress, isStepAddressValid } from './steps/step-address';
import { Step2Identity, isStep2Valid } from './steps/step-2-identity';
import { Step3Finances, isStep3Valid } from './steps/step-3-finances';
import { Step4Bank, isStep4Valid } from './steps/step-4-bank';
import { Step5Review } from './steps/step-5-review';
import { StepGuardian, isGuardianValid } from './steps/step-guardian';
import { StepGuardianPicker, isGuardianPickerValid } from './steps/step-guardian-picker';
import type { AddMemberFormValues } from './types';

type StepKey = 'personal' | 'personal-minor-only' | 'address' | 'identity' | 'finances' | 'bank' | 'guardian' | 'guardian-picker' | 'review';

const ADULT_STEPS: StepKey[] = ['personal', 'address', 'identity', 'finances', 'bank', 'review'];
const MINOR_STEPS: StepKey[] = ['personal', 'address', 'identity', 'guardian', 'review'];
const MINOR_RECORD_ONLY_STEPS: StepKey[] = ['personal-minor-only', 'guardian-picker', 'review'];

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
            recordOnly: false,
            guardianInvestorProfileId: '',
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
    const recordOnly = Boolean(values.recordOnly) && minor;
    const steps = recordOnly ? MINOR_RECORD_ONLY_STEPS : (minor ? MINOR_STEPS : ADULT_STEPS);
    const total = steps.length;

    const safeIndex = Math.min(index, total - 1);
    const currentKey = steps[safeIndex];
    const isLast = safeIndex === total - 1;

    const canContinue = useMemo(() => {
        switch (currentKey) {
            case 'personal':
                return isStep1Valid(values);
            case 'personal-minor-only':
                return isStep1MinorOnlyValid(values);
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
            case 'guardian-picker':
                return isGuardianPickerValid(values);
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
        if (recordOnly) {
            // Record-only minor: no FP KYC, no bank, no nominees required.
            payload.nominee = {
                name: '', relationship: '', dateOfBirth: '', pan: '', guardianName: '', guardianPan: '',
            };
            payload.bank = {
                ifscCode: '', accountNumber: '', primaryAccountHolderName: '', bankName: '', branchName: '',
            };
            (payload as any).address = undefined;
            payload.recordOnly = true;
        } else if (!minor) {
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

    const toggleRecordOnly = () => {
        setValue('recordOnly', !recordOnly, { shouldValidate: true });
        setIndex(0);
    };

    return (
        <View style={{ gap: 16 }}>
            <StepHeader step={safeIndex + 1} total={total} onBack={handleBack} />

            {minor && safeIndex === 0 && (
                <Pressable
                    onPress={toggleRecordOnly}
                    className={`rounded-2xl border p-4 ${recordOnly ? 'border-black bg-black/5' : 'border-gray-200'}`}
                >
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <View style={{ flex: 1, paddingRight: 12 }}>
                            <Text className="text-sm font-semibold text-gray-900 dark:text-white">
                                Track only (no KYC)
                            </Text>
                            <Text className="text-xs text-gray-500 mt-1">
                                Record this minor in Finhite and route investments through a guardian's account.
                            </Text>
                        </View>
                        <View
                            className={`h-6 w-11 rounded-full ${recordOnly ? 'bg-black' : 'bg-gray-300'}`}
                            style={{ justifyContent: 'center', padding: 2 }}
                        >
                            <View
                                className="h-5 w-5 rounded-full bg-white"
                                style={{ transform: [{ translateX: recordOnly ? 20 : 0 }] }}
                            />
                        </View>
                    </View>
                </Pressable>
            )}

            <RegistrationStepCard>
                <View style={{ gap: 20 }}>
                    {currentKey === 'personal' && (
                        <Step1Personal control={control} setValue={setValue} eyebrow={stepLabel} />
                    )}
                    {currentKey === 'personal-minor-only' && (
                        <Step1PersonalMinorOnly control={control} eyebrow={stepLabel} />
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
                    {currentKey === 'guardian-picker' && (
                        <StepGuardianPicker control={control} setValue={setValue} eyebrow={stepLabel} />
                    )}
                    {currentKey === 'review' && (
                        <Step5Review
                            values={values}
                            minor={minor}
                            recordOnly={recordOnly}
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
    'personal-minor-only': (n) => `ADD MINOR · STEP ${n}`,
    address: (n) => `ADD MEMBER · STEP ${n} · ADDRESS`,
    identity: (n) => `ADD MEMBER · STEP ${n}`,
    finances: (n) => `ADD MEMBER · STEP ${n} · KYC REQUIRED BY SEBI`,
    bank: (n) => `ADD MEMBER · STEP ${n}`,
    guardian: (n) => `ADD MEMBER · STEP ${n}`,
    'guardian-picker': (n) => `ADD MINOR · STEP ${n} · GUARDIAN`,
    review: (n) => `ADD MEMBER · STEP ${n} · REVIEW`,
};

export default AddMemberFlow;
