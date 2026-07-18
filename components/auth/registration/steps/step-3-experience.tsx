import React from 'react';
import { View } from 'react-native';
import { Controller, type Control } from 'react-hook-form';
import type { RegisterObj } from '@/types/auth';
import { INVESTING_EXPERIENCE_OPTIONS } from '@/data/registration';
import { SectionEyebrow } from '../section-eyebrow';
import { StepIntro } from '../step-intro';
import { ExperienceCard } from '../experience-card';

type Props = {
    control: Control<RegisterObj>;
};

export function Step3Experience({ control }: Props) {
    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow tone="profile">Investor Profile</SectionEyebrow>
                <StepIntro
                    title="How experienced are you with investing?"
                    subtitle="We'll adjust fund suggestions to match."
                />
            </View>

            <Controller
                control={control}
                name="investingExperience"
                render={({ field: { onChange, value } }) => (
                    <View style={{ gap: 10 }}>
                        {INVESTING_EXPERIENCE_OPTIONS.map((option) => (
                            <ExperienceCard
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

export function isStep3Valid(values: RegisterObj): boolean {
    return Boolean(values.investingExperience);
}

export default Step3Experience;
