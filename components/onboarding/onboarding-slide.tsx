import React from 'react';
import { View } from 'react-native';
import { SectionEyebrow } from '@/components/auth/registration/section-eyebrow';
import { StepIntro } from '@/components/auth/registration/step-intro';

type Props = {
    illustration: React.ReactNode;
    eyebrow: string;
    title: string;
    subtitle: string;
    width: number;
};

export function OnboardingSlide({
    illustration,
    eyebrow,
    title,
    subtitle,
    width,
}: Props) {
    return (
        <View
            style={{
                width,
                paddingHorizontal: 20,
                gap: 24,
            }}
        >
            <View
                style={{
                    backgroundColor: '#ffffff',
                    borderRadius: 20,
                    padding: 24,
                    minHeight: 180,
                    alignItems: 'center',
                    justifyContent: 'center',
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.05,
                    shadowRadius: 12,
                    elevation: 2,
                }}
            >
                {illustration}
            </View>
            <View style={{ gap: 10 }}>
                <SectionEyebrow>{eyebrow}</SectionEyebrow>
                <StepIntro title={title} subtitle={subtitle} />
            </View>
        </View>
    );
}

export default OnboardingSlide;
