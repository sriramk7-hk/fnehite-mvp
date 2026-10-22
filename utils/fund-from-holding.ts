import { FUND_CATEGORY, FUND_SUB_CATEGORY } from '@/enums/funds';
import type { Fund } from '@/types/fund';
import type { FundHolding } from '@/components/members/holdings/fund-list-item';

/** Limits are hydrated by the investment form using this fund's ISIN. */
export function fundFromHolding(holding: FundHolding): Fund {
    return {
        name: holding.fund || holding.isin || 'Unknown Fund',
        isin: holding.isin,
        amcLogo: holding.amcLogo,
        category: Object.values(FUND_CATEGORY).find((value) => value === holding.category),
        subCategory: Object.values(FUND_SUB_CATEGORY).find((value) => value === holding.subCategory),
    };
}
