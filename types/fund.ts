import type {
	FundCategoryValue,
	FundSubCategoryValue,
	MutualFundsAnalyticsTimelineValue,
} from '@/enums/funds';

export type ChartPoint = { label: string; value: number };

export type FundAnalytics = {
	nav?: number;
	changePercent?: number;
	changeValue?: number;
	charts?: Partial<Record<MutualFundsAnalyticsTimelineValue, ChartPoint[]>>;
};

export type FundSIPThreshold = {
	frequency?: string;
	amountMin?: number | null;
	amountMax?: number | null;
	amountMultiples?: number;
	dates?: unknown[];
};

export type FundLumpsumThreshold = {
	amountMin?: number | null;
	amountMax?: number | null;
	amountMultiples?: number;
	dates?: unknown[];
};

export type Fund = {
	id?: string;
	isin?: string;
	name: string;
	amcLogo?: string;
	category?: FundCategoryValue;
	subCategory?: FundSubCategoryValue;
	rating?: number;
	analytics?: FundAnalytics;
	sip?: FundSIPThreshold[] | null;
	lumpsum?: FundLumpsumThreshold | null;
	aum?: number;
};

export type PaginatedFundsResponse = {
	message?: string;
	funds: Fund[];
	total: number;
	hasMore: boolean;
	page: number;
	limit: number;
};
