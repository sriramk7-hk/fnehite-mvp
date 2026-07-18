import React from 'react';
import { View } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Controller, type Control } from 'react-hook-form';
import type { RegisterObj } from '@/types/auth';
import { Text } from '@/components/ui/text';
import DateScrollPicker from '@/components/date-scroll-picker';
import { SectionEyebrow } from '../section-eyebrow';
import { StepIntro } from '../step-intro';
import { FloatingLabelInput } from '../floating-label-input';
import { PhoneInput } from '../phone-input';
import { GenderPillGroup, type GenderPillValue } from '../gender-pill-group';

type Props = {
    control: Control<RegisterObj>;
};

export function Step1Personal({ control }: Props) {
    const router = useRouter();
    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow>Create Account</SectionEyebrow>
                <StepIntro
                    title="Let's get to know you"
                    subtitle="This is how your profile appears to your family members."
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
                        label="Email"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        placeholder="name@example.com"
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
                    Date of Birth
                </Text>
                <Controller
                    control={control}
                    name="birthday"
                    render={({ field: { onChange } }) => (
                        <DateScrollPicker
                            minYear={1950}
                            visibleItemCount={2}
                            maxYear={new Date().getFullYear()}
                            onDateSelected={onChange}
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

            <View style={{ alignItems: 'center' }}>
                <Text className="text-sm text-gray-500">
                    Already have an account?{' '}
                    <Text
                        className="text-sm font-semibold"
                        style={{ color: '#111827' }}
                        onPress={() => router.replace('/(auth)/login')}
                    >
                        Log in
                    </Text>
                </Text>
            </View>
        </View>
    );
}

export function isStep1Valid(values: RegisterObj): boolean {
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
