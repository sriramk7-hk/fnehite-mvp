export type ExperienceIconKey = 'seedling' | 'book' | 'chart';
export type HorizonRangeChip = '1-3 yrs' | '5+ yrs' | '15+ yrs';
export type RiskLevel = 1 | 2 | 3 | 4 | 5;

export type InvestingExperienceOption = {
    header: string;
    description: string;
    value: string;
    iconKey: ExperienceIconKey;
};

export type InvestingTimelineOption = {
    header: string;
    description: string;
    value: string;
    rangeChip: HorizonRangeChip;
};

export type RiskToleranceOption = {
    header: string;
    description: string;
    value: string;
    level: RiskLevel;
};

const INVESTING_EXPERIENCE_OPTIONS: InvestingExperienceOption[] = [
    { header: 'Just starting out', description: "New to investing — I'd like guidance and premade portfolios.", value: 'beginner', iconKey: 'seedling' },
    { header: 'I know the basics', description: 'Held SIPs or mutual funds before; comfortable with common terms.', value: 'intermediate', iconKey: 'book' },
    { header: 'Experienced investor', description: 'I actively manage my own portfolio and pick funds myself.', value: 'advanced', iconKey: 'chart' },
];

const INVESTING_TIME_LINE_OPTIONS: InvestingTimelineOption[] = [
    { header: 'Short term', description: 'I might need these funds for upcoming expenses.', value: 'upto_3_year', rangeChip: '1-3 yrs' },
    { header: 'Medium term', description: 'Growing wealth for goals like a home or education.', value: 'upto_5_year', rangeChip: '5+ yrs' },
    { header: 'Long term', description: "Retirement, children's future — let compounding work.", value: 'above_10_year', rangeChip: '15+ yrs' },
];

const RISK_TOLERANCE_OPTIONS: RiskToleranceOption[] = [
    { header: 'Very high risk', description: "Big swings are fine — I'm chasing maximum returns.", value: 'very_large', level: 5 },
    { header: 'High risk', description: "I'd hold through drops for the chance of high returns.", value: 'large', level: 4 },
    { header: 'Balanced', description: 'Some ups and downs are okay for moderate growth.', value: 'medium', level: 3 },
    { header: 'Low risk', description: 'Prefer steady, smaller returns over big swings.', value: 'small', level: 2 },
    { header: 'Very low risk', description: 'Protecting my money matters most — no big losses.', value: 'very_small', level: 1 },
];

export {
    INVESTING_EXPERIENCE_OPTIONS,
    INVESTING_TIME_LINE_OPTIONS,
    RISK_TOLERANCE_OPTIONS,
};
