export type OnboardingIllustrationKey =
    | 'future-path'
    | 'family-gift'
    | 'memory-timeline';

export type OnboardingAccent = 'primary' | 'coral' | 'gold';

export type OnboardingSlide = {
    title: string;
    subtitle: string;
    illustration: OnboardingIllustrationKey;
    accent: OnboardingAccent;
};

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
    {
        title: 'Build their future from today.',
        subtitle:
            "Start investing for your child's education, dreams and important life milestones.",
        illustration: 'future-path',
        accent: 'primary',
    },
    {
        title: 'Turn love into a growing gift.',
        subtitle:
            "Invite family and friends to contribute towards your child's future.",
        illustration: 'family-gift',
        accent: 'coral',
    },
    {
        title: 'Save more than money.',
        subtitle:
            "Preserve photos, videos and messages alongside your child's financial journey.",
        illustration: 'memory-timeline',
        accent: 'gold',
    },
];
