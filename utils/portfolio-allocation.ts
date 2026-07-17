import type { FundHolding } from '@/components/members/holdings/fund-list-item';
import { humanizeCategory, humanizeSubCategory } from '@/utils/fund-category';
import { MIN_SEGMENT_PCT, PORTFOLIO_ALLOCATION_COPY } from '@/constants/portfolio-allocation';

export type AllocationGroup = {
    key: string;
    label: string;
    color: string;
    invested: number;
    currentValue: number;
    percentage: number;
};

export type FundWithMeta = {
    holding: FundHolding;
    group: AllocationGroup;
    portfolioPct: number;
    gain: number;
    gainPct: number;
};

export type AllocationSummary = {
    groups: AllocationGroup[];
    totalInvested: number;
    totalCurrent: number;
    totalGain: number;
    totalGainPct: number;
    funds: FundWithMeta[];
};

function groupKeyFor(h: FundHolding): { key: string; label: string } {
    const sub = humanizeSubCategory(h.subCategory);
    if (sub) return { key: sub, label: sub };
    const cat = humanizeCategory(h.category);
    if (cat) return { key: cat, label: cat };
    return { key: '__other__', label: PORTFOLIO_ALLOCATION_COPY.OTHER_GROUP_LABEL };
}

export function groupHoldingsByAssetClass(
    holdings: FundHolding[],
    palette: readonly string[]
): AllocationSummary {
    const empty: AllocationSummary = {
        groups: [],
        totalInvested: 0,
        totalCurrent: 0,
        totalGain: 0,
        totalGainPct: 0,
        funds: [],
    };
    if (!holdings.length || palette.length === 0) return empty;

    const totals: { invested: number; current: number } = holdings.reduce(
        (acc, h) => {
            acc.invested += h.invested ?? 0;
            acc.current += h.currentValue ?? h.invested ?? 0;
            return acc;
        },
        { invested: 0, current: 0 } as { invested: number; current: number }
    );

    const groupMap = new Map<string, AllocationGroup>();
    for (const h of holdings) {
        const { key, label } = groupKeyFor(h);
        const existing = groupMap.get(key);
        const invested = h.invested ?? 0;
        const currentValue = h.currentValue ?? h.invested ?? 0;
        if (existing) {
            existing.invested += invested;
            existing.currentValue += currentValue;
        } else {
            groupMap.set(key, {
                key,
                label,
                color: '',
                invested,
                currentValue,
                percentage: 0,
            });
        }
    }

    let groups = Array.from(groupMap.values()).sort((a, b) => b.invested - a.invested);

    const smallGroups = groups.filter(
        (g) => totals.invested > 0 && (g.invested / totals.invested) * 100 < MIN_SEGMENT_PCT
    );
    if (smallGroups.length > 1) {
        const primary = groups.filter((g) => !smallGroups.includes(g));
        const merged: AllocationGroup = {
            key: '__other__',
            label: PORTFOLIO_ALLOCATION_COPY.OTHER_GROUP_LABEL,
            color: '',
            invested: smallGroups.reduce((s, g) => s + g.invested, 0),
            currentValue: smallGroups.reduce((s, g) => s + g.currentValue, 0),
            percentage: 0,
        };
        groups = [...primary, merged];
    }

    groups = groups.map((g, i) => ({
        ...g,
        color: palette[i % palette.length],
        percentage: totals.invested > 0 ? (g.invested / totals.invested) * 100 : 0,
    }));

    const groupByKey = new Map(groups.map((g) => [g.key, g]));

    const funds: FundWithMeta[] = holdings.map((h) => {
        const { key } = groupKeyFor(h);
        const group = groupByKey.get(key) ?? groupByKey.get('__other__') ?? groups[0];
        const invested = h.invested ?? 0;
        const currentValue = h.currentValue ?? h.invested ?? 0;
        const gain = currentValue - invested;
        const gainPct = invested > 0 ? (gain / invested) * 100 : 0;
        const portfolioPct = totals.invested > 0 ? (invested / totals.invested) * 100 : 0;
        return { holding: h, group, portfolioPct, gain, gainPct };
    });

    const totalGain = totals.current - totals.invested;
    const totalGainPct = totals.invested > 0 ? (totalGain / totals.invested) * 100 : 0;

    return {
        groups,
        totalInvested: totals.invested,
        totalCurrent: totals.current,
        totalGain,
        totalGainPct,
        funds,
    };
}
