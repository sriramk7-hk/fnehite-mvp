import { useMemo } from 'react';
import { VStack } from '@/components/ui/vstack';
import { PortfolioAllocationCard } from '@/components/members/holdings/portfolio-allocation-card';
import { PortfolioFundCard } from '@/components/members/holdings/portfolio-fund-card';
import { FUND_ACCENT_COLORS } from '@/constants/member-portfolio';
import { groupHoldingsByAssetClass } from '@/utils/portfolio-allocation';
import type { FundHolding } from '@/components/members/holdings/fund-list-item';

type Props = {
    holdings: FundHolding[];
    isLoading?: boolean;
};

export function PortfolioTab({ holdings, isLoading }: Props) {
    const summary = useMemo(
        () => groupHoldingsByAssetClass(holdings, FUND_ACCENT_COLORS),
        [holdings]
    );

    return (
        <VStack space="md">
            <PortfolioAllocationCard
                groups={summary.groups}
                totalCurrent={summary.totalCurrent}
                totalGain={summary.totalGain}
                totalGainPct={summary.totalGainPct}
                isLoading={isLoading}
            />
            {summary.funds.map((fund, idx) => (
                <PortfolioFundCard
                    key={fund.holding.isin ?? `${fund.holding.fund ?? 'fund'}-${idx}`}
                    fund={fund}
                />
            ))}
        </VStack>
    );
}
