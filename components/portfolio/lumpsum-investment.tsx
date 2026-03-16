import React, { useState } from 'react';
import { StyleSheet, Pressable } from 'react-native';
import { Text } from '@/components/ui/text';
import { Input, InputField } from '@/components/ui/input';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Divider } from '@/components/ui/divider';
import { useFundStore, useOrdersStore } from '@/stores';
import { Surface } from "@/components/ui/surface"
import { SectionBox } from "@/components/section-box"
import constants from "@/constants/constants"
import { Button, ButtonText } from "@/components/ui/button"
import { IndividualFundHeader } from "@/components/portfolio/individual-fund-header"
import { INVESTMENT_OPTIONS } from "@/constants/menu"
import { ORDER_TYPE } from '@/constants/fund';

export default function LumpsumInvestment({ onProceed }: { onProceed: () => void }) {
	const [amount, setAmount] = useState(0);

	let fund = useFundStore.getState().currentFund

	const lumpsum = fund.lumpsum || {}

	const handleNavigateConfirmOrder = () => {
		useOrdersStore.getState().setCurrentOrders([{
			investmentType: ORDER_TYPE.LUMPSUM,
			fund: fund,
			amount: amount
		}])
		onProceed()
	}

	return (
		<Surface className="p-4">
			{/* Fund Header */}
			<VStack space="2xl">
				
				<IndividualFundHeader fund={fund} />
				<Divider />

				<SectionBox title={"Amount"}>
					<HStack space="md" style={styles.inputTextStyle}>
						<Input className="w-3/4">
					        <InputField keyboardType="numeric" style={styles.amountValue} placeholder={"Enter Amount"} value={`${constants.CURRENCY_SYMBOL}${amount ? amount : ""}`} onChangeText={(data) => setAmount(Number(data.replace(/₹/g, "")))} />
					    </Input>

						<Pressable onPress={() => setAmount(amount + 500)}><Text style={styles.amountAdd}>+ 500</Text></Pressable>
					</HStack>
				</SectionBox>
				<Button onPress={() => handleNavigateConfirmOrder()}>
					<ButtonText>Proceed To Buy</ButtonText>
				</Button>
			</VStack>
		</Surface>
	);
}

const styles = StyleSheet.create({
	inputTextStyle: {
		alignItems: 'center', justifyContent: "space-between"
	},
	amountValue: {
		fontSize: 18,
		color: '#222',
		fontWeight: 'bold',
		marginRight: 8,
	},
	amountAdd: {
		fontSize: 15,
		color: '#2563eb',
		fontWeight: 'bold',
	},
});
