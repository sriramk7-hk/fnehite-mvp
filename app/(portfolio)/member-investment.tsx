import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container";
import MemberWealthSummary from "@/components/members/member-wealth-summary";
import { MemberPortfolioTabs } from "@/components/members/member-portfolio-tabs";
import { GuardianBanner } from "@/components/members/guardian-banner";
import { useMemberPortfolioData } from "@/hooks/useMemberPortfolioData";

export default function MemberInvestmentPage() {
	const { holdings, isHoldingsLoading, pendingOrders, sipOrders, transactions } =
		useMemberPortfolioData();

	return (
		<ScreenLayout className="flex-1" fixedHeader={<MemberInfoBadgeContainer />}>
			<VStack space="xl">
				<GuardianBanner />
				<MemberWealthSummary />
				<MemberPortfolioTabs
					holdings={holdings}
					isHoldingsLoading={isHoldingsLoading}
					pendingOrders={pendingOrders}
					sipOrders={sipOrders}
					transactions={transactions}
				/>
			</VStack>
		</ScreenLayout>
	);
}
