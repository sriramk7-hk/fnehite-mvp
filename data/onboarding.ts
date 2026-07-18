export type OnboardingIllustrationKey =
    | 'family-avatars'
    | 'shared-goals'
    | 'family-portfolio';

export type OnboardingSlide = {
    eyebrow: string;
    title: string;
    subtitle: string;
    illustration: OnboardingIllustrationKey;
};

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
    {
        eyebrow: 'Welcome to Finhite',
        title: "Your family's money, finally in one place",
        subtitle:
            "Invest in mutual funds together, set shared goals, and watch your family's wealth grow — all from one app.",
        illustration: 'family-avatars',
    },
    {
        eyebrow: 'Shared goals',
        title: 'Save towards goals — together',
        subtitle:
            'Create a goal, invite family members to contribute, and track every SIP that moves you closer to it.',
        illustration: 'shared-goals',
    },
    {
        eyebrow: 'Grow together',
        title: "See everyone's progress, celebrate the wins",
        subtitle:
            "One dashboard for the whole family's portfolios, with milestones and memories saved along the way.",
        illustration: 'family-portfolio',
    },
];
