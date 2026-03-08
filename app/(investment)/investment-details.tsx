import { ScrollView, ImageBackground } from "react-native";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ThemedText } from "@/components/themed-text";
import { InvestmentDetails } from "@/components/portfolio/investment-details"
import { useLocalSearchParams } from 'expo-router';

export default function SelectFund() {
	const { investmentType } = useLocalSearchParams()
	
	return (

		<ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
	      <ScrollView className="flex-1">
	          <ScreenLayout>
	          	<VStack space="lg">
	              <ThemedText type="title" themed>Investment Details</ThemedText>
	              <InvestmentDetails type={investmentType || ""} />
	            </VStack>
	          </ScreenLayout>
	      </ScrollView>
	    </ImageBackground>
	)
}