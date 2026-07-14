import { MUTUAL_FUNDS_ANALYTICS_TIMELINE } from '@/enums/funds';
import type { Fund } from '@/types/fund';

const POSITIVE_COLOR = '#1DCB6C';
const NEGATIVE_COLOR = '#F75555';
const NEUTRAL_COLOR = '#94a3b8';

export function computeFiveYearReturn(fund: Fund | undefined | null): number | null {
	const series = fund?.analytics?.charts?.[MUTUAL_FUNDS_ANALYTICS_TIMELINE.FIVE_YEAR];
	if (!Array.isArray(series) || series.length < 2) return null;
	const first = series[0]?.value;
	const last = series[series.length - 1]?.value;
	if (!first || !last) return null;
	return ((last - first) / first) * 100;
}

export function formatReturnPct(pct: number | null): string {
	if (pct === null || Number.isNaN(pct)) return '—';
	const sign = pct >= 0 ? '+' : '';
	return `${sign}${pct.toFixed(2)}%`;
}

export function returnColor(pct: number | null): string {
	if (pct === null || Number.isNaN(pct)) return NEUTRAL_COLOR;
	return pct >= 0 ? POSITIVE_COLOR : NEGATIVE_COLOR;
}
