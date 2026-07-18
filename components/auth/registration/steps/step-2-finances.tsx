import React from 'react';
import { View } from 'react-native';
import { Controller, type Control, useWatch } from 'react-hook-form';
import type { RegisterObj } from '@/types/auth';
import { Text } from '@/components/ui/text';
import * as SELECTION from '@/constants/select';
import { SectionEyebrow } from '../section-eyebrow';
import { StepIntro } from '../step-intro';
import { SelectRow } from '../select-row';
import { YesNoToggle } from '../yes-no-toggle';

const PEP_YES = SELECTION.POLITICALLY_EXPOSED.PEP_EXPOSED;
const PEP_NO = SELECTION.POLITICALLY_EXPOSED.NOT_APPLICABLE;

type Props = {
    control: Control<RegisterObj>;
};

export function Step2Finances({ control }: Props) {
    const values = useWatch({ control });
    const answered = countAnswered(values as RegisterObj);

    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow tone="sebi">KYC - Required by SEBI</SectionEyebrow>
                <StepIntro
                    title="Your family finances"
                    subtitle="5 quick questions — your answers stay on your profile."
                />
            </View>

            <View style={{ gap: 12 }}>
                <Controller
                    control={control}
                    name="employmentStatus"
                    render={({ field: { onChange, value } }) => (
                        <SelectRow
                            label="Employment status"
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
                            label="Wealth source"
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
                            label="Annual income"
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
                        <Text
                            className="text-[10px] font-semibold text-gray-400"
                            style={{ letterSpacing: 1, textTransform: 'uppercase' }}
                        >
                            Politically exposed person?
                        </Text>
                        <Text className="text-[11px] text-gray-500" style={{ marginTop: 2 }}>
                            You or a close relative holding public office. Most people answer No.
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

function countAnswered(values: RegisterObj): number {
    const fields: (keyof RegisterObj)[] = [
        'employmentStatus',
        'occupation',
        'wealthSource',
        'annualIncome',
        'politicallyExposed',
    ];
    return fields.reduce((n, f) => (values[f] ? n + 1 : n), 0);
}

export function isStep2Valid(values: RegisterObj): boolean {
    return countAnswered(values) === 5;
}

export default Step2Finances;
