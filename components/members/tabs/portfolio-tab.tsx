import { VStack } from "@/components/ui/vstack";
import { FullPortfolioList } from "@/components/members/holdings/full-portfolio-list";
import type { FundHolding } from "@/components/members/holdings/fund-list-item";

type Props = {
	holdings: FundHolding[];
	isLoading?: boolean;
};

export function PortfolioTab({ holdings, isLoading }: Props) {
	return (
		<VStack space="lg">
			<FullPortfolioList holdings={holdings} isLoading={isLoading} />
		</VStack>
	);
}
