import type { FundLumpsumThreshold } from '../types/fund';

export type InvestmentAmountValidation = {
    isValid: boolean;
    error: string | null;
    hint: string | null;
};

export function hasInvestmentLimits(threshold: FundLumpsumThreshold | null | undefined): boolean {
    const min = threshold?.amountMin;
    const max = threshold?.amountMax;
    return typeof min === 'number' && Number.isFinite(min) && min >= 0 &&
        typeof max === 'number' && Number.isFinite(max) && max > 0 && min <= max;
}

export function validateInvestmentAmount(
    amountStr: string,
    threshold: FundLumpsumThreshold | null | undefined,
): InvestmentAmountValidation {
    if (!hasInvestmentLimits(threshold)) {
        return { isValid: false, error: 'Investment limits are unavailable for this fund. Please try again later.', hint: null };
    }
    const min = threshold!.amountMin!;
    const max = threshold!.amountMax!;
    const hint = `Min ₹${min.toLocaleString('en-IN')} · Max ₹${max.toLocaleString('en-IN')}`;
    if (!amountStr.trim()) return { isValid: false, error: null, hint };
    const amount = Number(amountStr);
    let error: string | null = null;
    if (!Number.isFinite(amount) || amount <= 0) {
        error = 'Enter a valid investment amount greater than zero';
    } else if (amount < min) {
        error = `Minimum investment amount is ₹${min.toLocaleString('en-IN')}`;
    } else if (amount > max) {
        error = `Maximum investment amount is ₹${max.toLocaleString('en-IN')}`;
    }
    return { isValid: error === null, error, hint };
}
