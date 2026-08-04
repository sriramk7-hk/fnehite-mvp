import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container";
import { PortfolioTab } from "@/components/members/tabs/portfolio-tab";
import { useMemberPortfolioData } from "@/hooks/useMemberPortfolioData";

export default function PortfolioDetailPage() {
	const { holdings, isHoldingsLoading } = useMemberPortfolioData();

	return (
		<ScreenLayout className="flex-1" fixedHeader={<MemberInfoBadgeContainer />}>
			<VStack space="xl">
				<PortfolioTab holdings={holdings} isLoading={isHoldingsLoading} />
			</VStack>
		</ScreenLayout>
	);
}
