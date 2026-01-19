import { ScrollView } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { Text } from "react-native";
import PortfolioList from "@/components/portfolio/portfolio-list"

export default function SelectPortfolio() {

  return (
    <ScrollView className="flex-1">
      
        <VStack space="lg">
          <ScreenLayout>
            <Text className="text-3xl font-medium">Premade Portfolio</Text>
          </ScreenLayout>
        	<PortfolioList />
        </VStack>
    </ScrollView>
  );
}