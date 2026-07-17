const PREMADE_COPY = {
    SCREEN_TITLE: 'Select Investment',
    RECOMMENDED_TAG: 'RECOMMENDED',
    PREMADE_SECTION_TITLE: 'Curated for you',
    PREMADE_SECTION_SUBTITLE:
        'Expert-curated fund combinations — one tap, fully diversified. No fund-picking needed.',
    FUNDS_SECTION_TITLE: 'Funds',
    FUNDS_SECTION_SUBTITLE: 'For experienced investors',
    FUNDS_VIEW_ALL: 'View all funds ›',
    DETAIL_HEADER_TITLE: 'Premade Portfolios',
    DETAIL_SUBTITLE: 'Curated Multi-Asset Portfolio',
    DETAIL_RECOMMENDED_TAG: 'Recommended for your child',
    DETAIL_FUNDS_HEADING: 'FUNDS IN THIS PORTFOLIO',
    DETAIL_CTA: 'Select this portfolio',
    PAYMENT_HEADER_SUBTITLE: (fundCount: number) =>
        `${fundCount} funds · One-time investment`,
    PAYMENT_AMOUNT_LABEL: 'Investment amount',
    PAYMENT_BREAKDOWN_HEADING: 'ALLOCATION BREAKDOWN',
    PAYMENT_PROCEED_LABEL: 'Invest Now',
} as const;

const PREMADE_PIE_COLORS = [
    '#17C3B2',
    '#4A6572',
    '#F5B841',
    '#C08AF0',
    '#4FC3F7',
    '#EF5350',
] as const;

const PREMADE_QUICK_ADD_AMOUNTS = [5000, 10000, 30000] as const;

const SELECT_INVESTMENT_TAB = {
    PREMADE: 'premade',
    FUNDS: 'funds',
} as const;

type SelectInvestmentTabValue = (typeof SELECT_INVESTMENT_TAB)[keyof typeof SELECT_INVESTMENT_TAB];

const SELECT_INVESTMENT_TAB_ITEMS: { label: string; value: SelectInvestmentTabValue }[] = [
    { label: 'Premade Portfolios', value: SELECT_INVESTMENT_TAB.PREMADE },
    { label: 'Funds', value: SELECT_INVESTMENT_TAB.FUNDS },
];

export {
    PREMADE_COPY,
    PREMADE_PIE_COLORS,
    PREMADE_QUICK_ADD_AMOUNTS,
    SELECT_INVESTMENT_TAB,
    SELECT_INVESTMENT_TAB_ITEMS,
    type SelectInvestmentTabValue,
};
