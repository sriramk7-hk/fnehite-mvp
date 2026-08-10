import React from 'react';
import { View } from 'react-native';
import { Controller, type Control } from 'react-hook-form';

import { Text } from '@/components/ui/text';
import DateScrollPicker from '@/components/date-scroll-picker';
import { SectionEyebrow } from '@/components/auth/registration/section-eyebrow';
import { StepIntro } from '@/components/auth/registration/step-intro';
import { FloatingLabelInput } from '@/components/auth/registration/floating-label-input';
import { GenderPillGroup, type GenderPillValue } from '@/components/auth/registration/gender-pill-group';

import type { AddMemberFormValues } from '../types';

type Props = {
    control: Control<AddMemberFormValues>;
    eyebrow: string;
};

export function Step1PersonalMinorOnly({ control, eyebrow }: Props) {
    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow>{eyebrow}</SectionEyebrow>
                <StepIntro
                    title="About the minor"
                    subtitle="Basic details for tracking only — no KYC or contact info required."
                />
            </View>

            <View style={{ flexDirection: 'row', gap: 10 }}>
                <View style={{ flex: 1 }}>
                    <Controller
                        control={control}
                        name="firstName"
                        render={({ field: { onChange, value, onBlur } }) => (
                            <FloatingLabelInput
                                label="First Name"
                                value={value}
                                onChangeText={onChange}
                                onBlur={onBlur}
                                placeholder="Aditi"
                            />
                        )}
                    />
                </View>
                <View style={{ flex: 1 }}>
                    <Controller
                        control={control}
                        name="lastName"
                        render={({ field: { onChange, value, onBlur } }) => (
                            <FloatingLabelInput
                                label="Last Name"
                                value={value}
                                onChangeText={onChange}
                                onBlur={onBlur}
                                placeholder="Sharma"
                            />
                        )}
                    />
                </View>
            </View>

            <View style={{ gap: 8 }}>
                <Text
                    className="text-[10px] font-semibold text-gray-400"
                    style={{ letterSpacing: 1, textTransform: 'uppercase' }}
                >
                    Birthday
                </Text>
                <Controller
                    control={control}
                    name="birthday"
                    render={({ field: { onChange } }) => (
                        <DateScrollPicker
                            minYear={new Date().getFullYear() - 18}
                            maxYear={new Date().getFullYear()}
                            onDateSelected={onChange}
                            visibleItemCount={2}
                            itemHeight={35}
                            monthFormat='short'
                        />
                    )}
                />
            </View>

            <Controller
                control={control}
                name="gender"
                render={({ field: { onChange, value } }) => (
                    <GenderPillGroup
                        value={(value as GenderPillValue) ?? ''}
                        onChange={onChange}
                    />
                )}
            />
        </View>
    );
}

export function isStep1MinorOnlyValid(values: AddMemberFormValues): boolean {
    return (
        Boolean(values.firstName?.trim()) &&
        Boolean(values.lastName?.trim()) &&
        Boolean(values.birthday) &&
        Boolean(values.gender)
    );
}

export default Step1PersonalMinorOnly;
