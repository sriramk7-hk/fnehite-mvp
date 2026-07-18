import React from 'react';
import { View } from 'react-native';
import { Controller, type Control } from 'react-hook-form';
import type { RegisterObj } from '@/types/auth';
import { INVESTING_TIME_LINE_OPTIONS } from '@/data/registration';
import { SectionEyebrow } from '../section-eyebrow';
import { StepIntro } from '../step-intro';
import { HorizonCard } from '../horizon-card';

type Props = {
    control: Control<RegisterObj>;
};

export function Step4Horizon({ control }: Props) {
    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow tone="profile">Investor Profile</SectionEyebrow>
                <StepIntro
                    title="How long will this money stay invested?"
                    subtitle="Longer horizons can take more equity exposure."
                />
            </View>

            <Controller
                control={control}
                name="investingTimeline"
                render={({ field: { onChange, value } }) => (
                    <View style={{ gap: 10 }}>
                        {INVESTING_TIME_LINE_OPTIONS.map((option) => (
                            <HorizonCard
                                key={option.value}
                                option={option}
                                selected={value === option.value}
                                onPress={() => onChange(option.value)}
                            />
                        ))}
                    </View>
                )}
            />
        </View>
    );
}

export function isStep4Valid(values: RegisterObj): boolean {
    return Boolean(values.investingTimeline);
}

export default Step4Horizon;
