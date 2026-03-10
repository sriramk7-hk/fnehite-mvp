import { ScrollView, ImageBackground } from "react-native";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ThemedText } from "@/components/themed-text";
import MutualFundsList from "@/components/portfolio/mutual-funds-list"
import PremadePortfolioCard from '@/components/portfolio/premade-portfolio-card';

export default function SelectFund() {
	
	
	return (

		<ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
	      <ScrollView className="flex-1">
	          <ScreenLayout>
	          	<VStack space="lg">
	              <ThemedText type="title" themed>Select Investment</ThemedText>
			      <PremadePortfolioCard />
	              <MutualFundsList />
	            </VStack>
	          </ScreenLayout>
	      </ScrollView>
	    </ImageBackground>
	)
}