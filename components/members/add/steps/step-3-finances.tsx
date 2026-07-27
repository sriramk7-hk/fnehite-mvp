import React from 'react';
import { View } from 'react-native';
import { Controller, type Control, useWatch } from 'react-hook-form';

import { Text } from '@/components/ui/text';
import * as SELECTION from '@/constants/select';
import { SectionEyebrow } from '@/components/auth/registration/section-eyebrow';
import { StepIntro } from '@/components/auth/registration/step-intro';
import { SelectRow } from '@/components/auth/registration/select-row';
import { YesNoToggle } from '@/components/auth/registration/yes-no-toggle';

import type { AddMemberFormValues } from '../types';

const PEP_YES = SELECTION.POLITICALLY_EXPOSED.PEP_EXPOSED;
const PEP_NO = SELECTION.POLITICALLY_EXPOSED.NOT_APPLICABLE;

type Props = {
    control: Control<AddMemberFormValues>;
    eyebrow: string;
};

export function Step3Finances({ control, eyebrow }: Props) {
    const values = useWatch({ control }) as AddMemberFormValues;
    const answered = countAnswered(values);

    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow tone="sebi">{eyebrow}</SectionEyebrow>
                <StepIntro
                    title="Their financial profile"
                    subtitle="5 quick questions — tap a row to choose."
                />
            </View>

            <View style={{ gap: 12 }}>
                <Controller
                    control={control}
                    name="employmentStatus"
                    render={({ field: { onChange, value } }) => (
                        <SelectRow
                            label="Employment Status"
                            options={SELECTION.EMPLOYMENT_STATUS_OPTIONS}
                            value={value}
                            onChange={onChange}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="occupation"
                    render={({ field: { onChange, value } }) => (
                        <SelectRow
                            label="Occupation"
                            options={SELECTION.OCCUPATION_OPTIONS}
                            value={value}
                            onChange={onChange}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="wealthSource"
                    render={({ field: { onChange, value } }) => (
                        <SelectRow
                            label="Wealth Source"
                            options={SELECTION.WEALTH_SOURCE_OPTIONS}
                            value={value}
                            onChange={onChange}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="annualIncome"
                    render={({ field: { onChange, value } }) => (
                        <SelectRow
                            label="Annual Income"
                            options={SELECTION.INCOME_SLAB_OPTIONS}
                            value={value}
                            onChange={onChange}
                        />
                    )}
                />

                <View
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderWidth: 1,
                        borderColor: '#e5e7eb',
                        borderRadius: 12,
                        paddingHorizontal: 14,
                        paddingVertical: 12,
                        gap: 12,
                    }}
                >
                    <View style={{ flex: 1 }}>
                        <Text className="text-sm font-semibold text-gray-900">
                            Politically exposed person?
                        </Text>
                        <Text className="text-[11px] text-gray-500" style={{ marginTop: 2 }}>
                            Holds public office, or a close relative does. Most people answer No.
                        </Text>
                    </View>
                    <Controller
                        control={control}
                        name="politicallyExposed"
                        render={({ field: { onChange, value } }) => (
                            <YesNoToggle
                                value={value}
                                yesValue={PEP_YES}
                                noValue={PEP_NO}
                                onChange={onChange}
                            />
                        )}
                    />
                </View>
            </View>

            <Text className="text-xs text-gray-500">{answered} of 5 answered</Text>
        </View>
    );
}

function countAnswered(values: AddMemberFormValues): number {
    const fields: (keyof AddMemberFormValues)[] = [
        'employmentStatus',
        'occupation',
        'wealthSource',
        'annualIncome',
        'politicallyExposed',
    ];
    return fields.reduce((n, f) => (values[f] ? n + 1 : n), 0);
}

export function isStep3Valid(values: AddMemberFormValues): boolean {
    return countAnswered(values) === 5;
}

export default Step3Finances;
