export const PORTFOLIO_ALLOCATION_COPY = {
    ALLOCATION_TITLE: 'Portfolio Allocation',
    INVESTED_LABEL: 'INVESTED',
    CURRENT_LABEL: 'CURRENT',
    GAIN_LABEL: 'GAIN',
    PORTFOLIO_SHARE: (pct: number) => `${pct.toFixed(1)}% of portfolio`,
    EMPTY_MESSAGE: 'No holdings yet.',
    OTHER_GROUP_LABEL: 'Other',
} as const;

export const ALLOCATION_BAR_HEIGHT = 10;
export const FUND_BAR_HEIGHT = 4;
export const MIN_SEGMENT_PCT = 1.5;
