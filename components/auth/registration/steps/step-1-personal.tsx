import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Controller, type Control, type UseFormSetValue } from 'react-hook-form';
import type { RegisterObj } from '@/types/auth';
import { Text } from '@/components/ui/text';
import DateScrollPicker from '@/components/date-scroll-picker';
import { SectionEyebrow } from '../section-eyebrow';
import { StepIntro } from '../step-intro';
import { FloatingLabelInput } from '../floating-label-input';
import { GenderPillGroup, type GenderPillValue } from '../gender-pill-group';
import { OtpVerifyField } from '@/components/otp/otp-verify-field';

type Props = {
    control: Control<RegisterObj>;
    setValue: UseFormSetValue<RegisterObj>;
};

export function Step1Personal({ control, setValue }: Props) {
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
                render={({ field: { onChange, value } }) => (
                    <OtpVerifyField
                        target="email"
                        label="Email"
                        value={value ?? ''}
                        onChangeText={onChange}
                        isValueValid={/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value ?? '')}
                        onVerified={(token) =>
                            setValue('emailVerificationToken', token, { shouldValidate: true })
                        }
                        onInvalidated={() =>
                            setValue('emailVerificationToken', '', { shouldValidate: true })
                        }
                    />
                )}
            />

            <Controller
                control={control}
                name="mobileNumber"
                render={({ field: { onChange, value } }) => (
                    <OtpVerifyField
                        target="phone"
                        label="Mobile Number"
                        value={value ?? ''}
                        onChangeText={(v) => onChange(v.replace(/[^0-9]/g, '').slice(0, 10))}
                        isd="+91"
                        isValueValid={(value ?? '').length === 10}
                        onVerified={(token) =>
                            setValue('mobileVerificationToken', token, { shouldValidate: true })
                        }
                        onInvalidated={() =>
                            setValue('mobileVerificationToken', '', { shouldValidate: true })
                        }
                    />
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
        Boolean(values.gender) &&
        Boolean(values.emailVerificationToken) &&
        Boolean(values.mobileVerificationToken)
    );
}

export default Step1Personal;
