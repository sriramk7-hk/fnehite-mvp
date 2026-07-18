import React from 'react';
import { View } from 'react-native';
import { Controller, type Control } from 'react-hook-form';
import type { RegisterObj } from '@/types/auth';
import { RISK_TOLERANCE_OPTIONS } from '@/data/registration';
import { SectionEyebrow } from '../section-eyebrow';
import { StepIntro } from '../step-intro';
import { RiskLevelCard } from '../risk-level-card';

type Props = {
    control: Control<RegisterObj>;
};

export function Step5Risk({ control }: Props) {
    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow tone="profile">Investor Profile</SectionEyebrow>
                <StepIntro
                    title="How much risk feels right?"
                    subtitle="If your ₹1,00,000 dropped to ₹85,000 in a bad month, what would you do?"
                />
            </View>

            <Controller
                control={control}
                name="riskTolerance"
                render={({ field: { onChange, value } }) => (
                    <View style={{ gap: 10 }}>
                        {RISK_TOLERANCE_OPTIONS.map((option) => (
                            <RiskLevelCard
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

export function isStep5Valid(values: RegisterObj): boolean {
    return Boolean(values.riskTolerance);
}

export default Step5Risk;
