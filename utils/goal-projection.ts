// Simple projection helpers used by the goal Plan screen.
// All rates are annual percentages (e.g., 12 = 12% / yr).

export interface GoalPlanInput {
    targetAmount: number;
    targetYear: number;
    existingSavings?: number;
    expectedInflation?: number;
    expectedReturn?: number;
    now?: Date;
}

export interface GoalPlan {
    monthsRemaining: number;
    inflatedTarget: number;
    monthlySIP: number;
    oneTimeBoost: number;
    projectedValue: number;
    series: { invested: number; value: number }[];
}

const DEFAULT_INFLATION = 8;
const DEFAULT_RETURN = 12;
const SERIES_POINTS = 24;

const monthsBetween = (from: Date, targetYear: number) => {
    const target = new Date(targetYear, 11, 31);
    const months =
        (target.getFullYear() - from.getFullYear()) * 12 + (target.getMonth() - from.getMonth());
    return Math.max(1, months);
};

// PMT: monthly contribution needed to reach FV given monthly rate r and n months, with a lump PV.
const pmtForFV = (fv: number, pv: number, monthlyRate: number, months: number) => {
    if (months <= 0) return fv;
    if (monthlyRate === 0) return Math.max(0, (fv - pv) / months);
    const growthFactor = Math.pow(1 + monthlyRate, months);
    const pvGrown = pv * growthFactor;
    const numerator = fv - pvGrown;
    const denominator = (growthFactor - 1) / monthlyRate;
    return Math.max(0, numerator / denominator);
};

// FV of a PV + monthly SIP compounded monthly.
const fvOfSIP = (pv: number, pmt: number, monthlyRate: number, months: number) => {
    if (months <= 0) return pv;
    if (monthlyRate === 0) return pv + pmt * months;
    const growthFactor = Math.pow(1 + monthlyRate, months);
    return pv * growthFactor + pmt * ((growthFactor - 1) / monthlyRate);
};

export const computeGoalPlan = ({
    targetAmount,
    targetYear,
    existingSavings = 0,
    expectedInflation = DEFAULT_INFLATION,
    expectedReturn = DEFAULT_RETURN,
    now = new Date(),
}: GoalPlanInput): GoalPlan => {
    const monthsRemaining = monthsBetween(now, targetYear);
    const years = monthsRemaining / 12;

    const inflatedTarget = targetAmount * Math.pow(1 + expectedInflation / 100, years);
    const monthlyRate = expectedReturn / 100 / 12;

    const monthlySIP = pmtForFV(inflatedTarget, existingSavings, monthlyRate, monthsRemaining);
    const projectedValue = fvOfSIP(existingSavings, monthlySIP, monthlyRate, monthsRemaining);

    // "One-time boost" == a lump today that alone (no SIP) grows to inflatedTarget.
    // Useful for the small mini-card next to Projected value.
    const oneTimeBoost = inflatedTarget / Math.pow(1 + monthlyRate, monthsRemaining);

    const stepMonths = Math.max(1, Math.floor(monthsRemaining / SERIES_POINTS));
    const series: { invested: number; value: number }[] = [];
    for (let m = 0; m <= monthsRemaining; m += stepMonths) {
        const invested = existingSavings + monthlySIP * m;
        const value = fvOfSIP(existingSavings, monthlySIP, monthlyRate, m);
        series.push({ invested, value });
        if (series.length > SERIES_POINTS + 1) break;
    }
    if (series[series.length - 1]?.value !== projectedValue) {
        series.push({ invested: existingSavings + monthlySIP * monthsRemaining, value: projectedValue });
    }

    return {
        monthsRemaining,
        inflatedTarget: Math.round(inflatedTarget),
        monthlySIP: Math.max(0, Math.round(monthlySIP)),
        oneTimeBoost: Math.max(0, Math.round(oneTimeBoost)),
        projectedValue: Math.round(projectedValue),
        series,
    };
};

// Format a rupee amount as a short label like "₹6,250".
export const formatRupees = (n: number, symbol = '₹') => `${symbol}${Math.round(n).toLocaleString('en-IN')}`;
