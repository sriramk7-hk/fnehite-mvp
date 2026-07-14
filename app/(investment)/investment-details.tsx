import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { InvestmentDetails } from "@/components/portfolio/investment-details";
import { useLocalSearchParams } from 'expo-router';

export default function SelectFund() {
	const { investmentType } = useLocalSearchParams();

	return (
		<SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }} edges={['top', 'bottom']}>
			<View style={{ flex: 1 }}>
				<InvestmentDetails type={(investmentType as string) || ""} />
			</View>
		</SafeAreaView>
	);
}
