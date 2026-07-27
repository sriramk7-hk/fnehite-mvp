import React from 'react';
import { View } from 'react-native';
import { Controller, type Control } from 'react-hook-form';

import { Text } from '@/components/ui/text';
import DateScrollPicker from '@/components/date-scroll-picker';
import { SectionEyebrow } from '@/components/auth/registration/section-eyebrow';
import { StepIntro } from '@/components/auth/registration/step-intro';
import { FloatingLabelInput } from '@/components/auth/registration/floating-label-input';
import { PhoneInput } from '@/components/auth/registration/phone-input';
import { GenderPillGroup, type GenderPillValue } from '@/components/auth/registration/gender-pill-group';

import type { AddMemberFormValues } from '../types';

type Props = {
    control: Control<AddMemberFormValues>;
    eyebrow: string;
};

export function Step1Personal({ control, eyebrow }: Props) {
    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow>{eyebrow}</SectionEyebrow>
                <StepIntro
                    title="Who are we adding, and how do we reach them?"
                    subtitle="Basic details as they appear on official documents, plus contact info for OTP and updates."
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

            <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value, onBlur } }) => (
                    <FloatingLabelInput
                        label="Email Address"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        placeholder="aditi.sharma@example.com"
                    />
                )}
            />

            <Controller
                control={control}
                name="mobileNumber"
                render={({ field: { onChange, value } }) => (
                    <PhoneInput value={value} onChange={onChange} />
                )}
            />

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
                            minYear={1930}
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

export function isStep1Valid(values: AddMemberFormValues): boolean {
    return (
        Boolean(values.firstName?.trim()) &&
        Boolean(values.lastName?.trim()) &&
        Boolean(values.email?.trim()) &&
        /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email ?? '') &&
        (values.mobileNumber ?? '').length === 10 &&
        Boolean(values.birthday) &&
        Boolean(values.gender)
    );
}

export default Step1Personal;
