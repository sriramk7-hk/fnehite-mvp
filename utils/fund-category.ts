import { FUND_SUB_CATEGORY, type FundSubCategoryValue } from '@/enums/funds';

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
