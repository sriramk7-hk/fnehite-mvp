import {
	FUND_CATEGORY,
	FUND_SUB_CATEGORY,
	type FundCategoryValue,
	type FundSubCategoryValue,
} from '@/enums/funds';

const FUND_RISK = {
	LOW: 'low',
	MODERATE: 'moderate',
	MODERATELY_HIGH: 'moderately_high',
	HIGH: 'high',
	VERY_HIGH: 'very_high',
} as const;

export type FundRiskValue = (typeof FUND_RISK)[keyof typeof FUND_RISK];

const RISK_LABELS: Record<FundRiskValue, string> = {
	[FUND_RISK.LOW]: 'Low Risk',
	[FUND_RISK.MODERATE]: 'Moderate Risk',
	[FUND_RISK.MODERATELY_HIGH]: 'Moderately High Risk',
	[FUND_RISK.HIGH]: 'High Risk',
	[FUND_RISK.VERY_HIGH]: 'Very High Risk',
};

const SUB_CATEGORY_RISK: Partial<Record<FundSubCategoryValue, FundRiskValue>> = {
	[FUND_SUB_CATEGORY.SMALL_CAP]: FUND_RISK.VERY_HIGH,
	[FUND_SUB_CATEGORY.SECTORAL_THEMATIC]: FUND_RISK.VERY_HIGH,
	[FUND_SUB_CATEGORY.INFRASTRUCTURE]: FUND_RISK.VERY_HIGH,
	[FUND_SUB_CATEGORY.PSU]: FUND_RISK.VERY_HIGH,
	[FUND_SUB_CATEGORY.MID_CAP]: FUND_RISK.HIGH,
	[FUND_SUB_CATEGORY.FLEXI_CAP]: FUND_RISK.HIGH,
	[FUND_SUB_CATEGORY.MULTI_CAP]: FUND_RISK.HIGH,
	[FUND_SUB_CATEGORY.ELSS]: FUND_RISK.HIGH,
	[FUND_SUB_CATEGORY.LARGE_CAP]: FUND_RISK.MODERATELY_HIGH,
	[FUND_SUB_CATEGORY.LARGE_AND_MID_CAP]: FUND_RISK.MODERATELY_HIGH,
	[FUND_SUB_CATEGORY.INDEX_PASSIVE]: FUND_RISK.MODERATELY_HIGH,
	[FUND_SUB_CATEGORY.MULTI_ASSET]: FUND_RISK.MODERATE,
	[FUND_SUB_CATEGORY.EQUITY_HYBRID]: FUND_RISK.MODERATE,
};

const CATEGORY_LABELS: Record<FundCategoryValue, string> = {
	[FUND_CATEGORY.EQUITY]: 'Equity',
	[FUND_CATEGORY.HYBRID]: 'Hybrid',
	[FUND_CATEGORY.DEBT]: 'Debt',
	[FUND_CATEGORY.LIQUID]: 'Liquid',
	[FUND_CATEGORY.SOLUTION_ORIENTED]: 'Solution Oriented',
	[FUND_CATEGORY.OTHER]: 'Other',
};

export function humanizeCategory(value: string | undefined | null): string {
	if (!value) return '';
	const known = CATEGORY_LABELS[value as FundCategoryValue];
	if (known) return known;
	return value.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function getFundRiskLabel(subCategory: string | undefined | null, category?: string | null): string {
	if (subCategory) {
		const key = subCategory as FundSubCategoryValue;
		const risk = SUB_CATEGORY_RISK[key];
		if (risk) return RISK_LABELS[risk];
	}
	if (category === FUND_CATEGORY.DEBT || category === FUND_CATEGORY.LIQUID) {
		return RISK_LABELS[FUND_RISK.LOW];
	}
	return RISK_LABELS[FUND_RISK.MODERATELY_HIGH];
}

export { FUND_RISK };

const LABELS: Record<FundSubCategoryValue, string> = {
	[FUND_SUB_CATEGORY.LARGE_CAP]: 'Large Cap',
	[FUND_SUB_CATEGORY.MID_CAP]: 'Mid Cap',
	[FUND_SUB_CATEGORY.SMALL_CAP]: 'Small Cap',
	[FUND_SUB_CATEGORY.LARGE_AND_MID_CAP]: 'Large & Mid Cap',
	[FUND_SUB_CATEGORY.FLEXI_CAP]: 'Flexi Cap',
	[FUND_SUB_CATEGORY.MULTI_CAP]: 'Multi Cap',
	[FUND_SUB_CATEGORY.SECTORAL_THEMATIC]: 'Sectoral',
	[FUND_SUB_CATEGORY.INDEX_PASSIVE]: 'Index',
	[FUND_SUB_CATEGORY.ELSS]: 'ELSS',
	[FUND_SUB_CATEGORY.MULTI_ASSET]: 'Multi Asset',
	[FUND_SUB_CATEGORY.EQUITY_HYBRID]: 'Equity Hybrid',
	[FUND_SUB_CATEGORY.INFRASTRUCTURE]: 'Infrastructure',
	[FUND_SUB_CATEGORY.PSU]: 'PSU',
};

export const SUB_CATEGORY_ORDER: FundSubCategoryValue[] = [
	FUND_SUB_CATEGORY.INDEX_PASSIVE,
	FUND_SUB_CATEGORY.FLEXI_CAP,
	FUND_SUB_CATEGORY.SECTORAL_THEMATIC,
	FUND_SUB_CATEGORY.LARGE_CAP,
	FUND_SUB_CATEGORY.MID_CAP,
	FUND_SUB_CATEGORY.SMALL_CAP,
	FUND_SUB_CATEGORY.LARGE_AND_MID_CAP,
	FUND_SUB_CATEGORY.MULTI_CAP,
	FUND_SUB_CATEGORY.ELSS,
	FUND_SUB_CATEGORY.MULTI_ASSET,
	FUND_SUB_CATEGORY.EQUITY_HYBRID,
	FUND_SUB_CATEGORY.INFRASTRUCTURE,
	FUND_SUB_CATEGORY.PSU,
];

export function humanizeSubCategory(value: string | undefined | null): string {
	if (!value) return '';
	const known = LABELS[value as FundSubCategoryValue];
	if (known) return known;
	return value.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}
