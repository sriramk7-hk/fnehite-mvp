import { useMemo, useState } from 'react';
import { VStack } from '@/components/ui/vstack';
import { PortfolioAllocationCard } from '@/components/members/holdings/portfolio-allocation-card';
import { PortfolioFundCard } from '@/components/members/holdings/portfolio-fund-card';
import { HoldingActionDrawer } from '@/components/portfolio/holding-action-drawer';
import { FUND_ACCENT_COLORS } from '@/constants/member-portfolio';
import { groupHoldingsByAssetClass } from '@/utils/portfolio-allocation';
import type { FundHolding } from '@/components/members/holdings/fund-list-item';
import type { FundWithMeta } from '@/utils/portfolio-allocation';

type Props = {
    holdings: FundHolding[];
    isLoading?: boolean;
};

export function PortfolioTab({ holdings, isLoading }: Props) {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [selectedFund, setSelectedFund] = useState<FundWithMeta | null>(null);

    const summary = useMemo(
        () => groupHoldingsByAssetClass(holdings, FUND_ACCENT_COLORS),
        [holdings]
    );

    const handleFundPress = (fund: FundWithMeta) => {
        setSelectedFund(fund);
        setDrawerOpen(true);
    };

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
                    onPress={() => handleFundPress(fund)}
                />
            ))}

            <HoldingActionDrawer
                isOpen={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                fund={selectedFund}
            />
        </VStack>
    );
}
