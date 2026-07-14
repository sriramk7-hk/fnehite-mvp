import { ScrollView, ImageBackground } from "react-native";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ThemedText } from "@/components/themed-text";
import MutualFundsList from "@/components/portfolio/mutual-funds-list"
import PremadePortfolioCard from '@/components/portfolio/premade-portfolio-card';
import CartBadge from '@/components/cart/cart-badge';

export default function SelectFund() {


	return (

		<ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
			<ScreenLayout className="pb-24">
				<VStack space="lg">
					<HStack className="justify-between items-center">
						<ThemedText type="title" themed>Select Investment</ThemedText>
						<CartBadge hideWhenEmpty />
					</HStack>
					<PremadePortfolioCard />
					<MutualFundsList />
				</VStack>
			</ScreenLayout>
		</ImageBackground>
	)
}