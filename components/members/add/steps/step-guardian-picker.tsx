import React from 'react';
import { View, Pressable, ActivityIndicator } from 'react-native';
import { useWatch, type Control, type UseFormSetValue } from 'react-hook-form';
import { useQuery } from '@tanstack/react-query';

import { Text } from '@/components/ui/text';
import { SectionEyebrow } from '@/components/auth/registration/section-eyebrow';
import { StepIntro } from '@/components/auth/registration/step-intro';
import { getGuardianCandidates } from '@/api/member';

import type { AddMemberFormValues, GuardianCandidate } from '../types';

type Props = {
    control: Control<AddMemberFormValues>;
    setValue: UseFormSetValue<AddMemberFormValues>;
    eyebrow: string;
};

export function StepGuardianPicker({ control, setValue, eyebrow }: Props) {
    const { data, isLoading, error } = useQuery({
        queryKey: ['guardian-candidates'],
        queryFn: getGuardianCandidates,
    });

    const candidates: GuardianCandidate[] = data?.candidates ?? [];
    const selectedId = useWatch({ control, name: 'guardianInvestorProfileId' });

    const handleSelect = (c: GuardianCandidate) => {
        setValue('guardianInvestorProfileId', c.investorProfileId, { shouldValidate: true });
        setValue('guardianDisplayName', c.name, { shouldValidate: true });
    };

    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow>{eyebrow}</SectionEyebrow>
                <StepIntro
                    title="Pick a guardian"
                    subtitle="Choose an adult member whose bank account and KYC will be used when investing for this minor."
                />
            </View>

            <View style={{ gap: 12 }}>
                {isLoading && <ActivityIndicator />}
                {error && (
                    <Text className="text-red-500 text-sm">
                        Failed to load guardian candidates.
                    </Text>
                )}
                {!isLoading && candidates.length === 0 && (
                    <Text className="text-gray-500 text-sm">
                        No onboarded adult members found. Add one first before creating a record-only minor.
                    </Text>
                )}
                {candidates.map((c) => {
                    const selected = selectedId === c.investorProfileId;
                    return (
                        <Pressable
                            key={c.investorProfileId}
                            onPress={() => handleSelect(c)}
                            className={`rounded-2xl border p-4 ${selected ? 'border-black bg-black/5' : 'border-gray-200'}`}
                        >
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                <View style={{ flex: 1 }}>
                                    <Text className="text-base font-semibold text-gray-900 dark:text-white">
                                        {c.name}
                                    </Text>
                                    {c.pan ? (
                                        <Text className="text-xs text-gray-500 mt-1">PAN {c.pan}</Text>
                                    ) : null}
                                </View>
                                <View
                                    className={`h-5 w-5 rounded-full border-2 ${selected ? 'border-black bg-black' : 'border-gray-300'}`}
                                />
                            </View>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}

export function isGuardianPickerValid(values: AddMemberFormValues): boolean {
    return Boolean(values.guardianInvestorProfileId);
}

export default StepGuardianPicker;
