import React from 'react';
import { View } from 'react-native';
import { Controller, type Control } from 'react-hook-form';

import { Text } from '@/components/ui/text';
import DateScrollPicker from '@/components/date-scroll-picker';
import * as SELECTION from '@/constants/select';
import { SectionEyebrow } from '@/components/auth/registration/section-eyebrow';
import { StepIntro } from '@/components/auth/registration/step-intro';
import { FloatingLabelInput } from '@/components/auth/registration/floating-label-input';
import { PanInput, isValidPan } from '@/components/auth/registration/pan-input';
import { SelectRow } from '@/components/auth/registration/select-row';

import type { AddMemberFormValues } from '../types';

type Props = {
    control: Control<AddMemberFormValues>;
    eyebrow: string;
};

export function StepGuardian({ control, eyebrow }: Props) {
    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow>{eyebrow}</SectionEyebrow>
                <StepIntro
                    title="Their guardian"
                    subtitle="Required for minors — the guardian will operate this account until they turn 18."
                />
            </View>

            <Controller
                control={control}
                name="nominee.name"
                render={({ field: { onChange, value, onBlur } }) => (
                    <FloatingLabelInput
                        label="Guardian Name"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        placeholder="Full name"
                    />
                )}
            />

            <Controller
                control={control}
                name="nominee.pan"
                render={({ field: { onChange, value } }) => (
                    <PanInput
                        value={value}
                        onChange={onChange}
                        label="Guardian PAN"
                    />
                )}
            />

            <Controller
                control={control}
                name="nominee.relationship"
                render={({ field: { onChange, value } }) => (
                    <SelectRow
                        label="Guardian Relationship"
                        options={SELECTION.RELATIONSHIP_OPTIONS}
                        value={value}
                        onChange={onChange}
                    />
                )}
            />

            <View style={{ gap: 8 }}>
                <Text
                    className="text-[10px] font-semibold text-gray-400"
                    style={{ letterSpacing: 1, textTransform: 'uppercase' }}
                >
                    Guardian Birthday
                </Text>
                <Controller
                    control={control}
                    name="nominee.dateOfBirth"
                    render={({ field: { onChange } }) => (
                        <DateScrollPicker
                            minYear={1930}
                            maxYear={new Date().getFullYear()}
                            onDateSelected={onChange}
                        />
                    )}
                />
            </View>
        </View>
    );
}

export function isGuardianValid(values: AddMemberFormValues): boolean {
    const n = values.nominee ?? { name: '', relationship: '', dateOfBirth: '', pan: '', guardianName: '', guardianPan: '' };
    return (
        Boolean(n.name?.trim()) &&
        isValidPan(n.pan ?? '') &&
        Boolean(n.relationship) &&
        Boolean(n.dateOfBirth)
    );
}

export default StepGuardian;
