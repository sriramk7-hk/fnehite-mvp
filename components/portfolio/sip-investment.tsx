import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text } from '@/components/ui/text';
import { Input, InputField } from '@/components/ui/input';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Divider } from '@/components/ui/divider';
import { useFundStore, useOrdersStore } from '@/stores';
import { Image as UIImage } from '@/components/ui/image';
import { Surface } from "@/components/ui/surface"
import { Select, SelectContent, SelectBackdrop, SelectPortal, SelectItem, SelectTrigger, SelectInput } from '@/components/ui/select';
import { SectionBox } from "@/components/section-box"
import { SIP_FREQUENCY_OPTIONS } from "@/constants/select"
import constants from "@/constants/constants"
import { Button, ButtonText } from "@/components/ui/button"
import { IndividualFundHeader } from "@/components/portfolio/individual-fund-header"
import { INVESTMENT_OPTIONS } from "@/constants/menu"
import { ORDER_TYPE } from '@/constants/fund';
import { useRouter } from 'expo-router';
import { useMembersStore } from '@/stores';

export default function SIPInvestment({ onProceed }: { onProceed: () => void }) {
	const router = useRouter();
	const [numberOfInstallments, setNumberOfInstallments] = useState(0);
	const [installmentAmount, setInstallmentAmount] = useState(0);
	const [frequency, setFrequency] = useState('');
	const [selectedMandate, setSelectedMandate] = useState(null);
	const [selectedSIPScheme, setSelectedSIPScheme] = useState<any>({})

	let fund = useFundStore.getState().currentFund
	let member = useMembersStore.getState().currentMember

	const sip = fund.sip || []

	let sipFrequenciesForFund = SIP_FREQUENCY_OPTIONS.filter((val) => 
		sip.find((value: any) => value.frequency === val.value)
	)

	const handleFrequencyChange = (data: any) => {
		setFrequency(data)
		let selectedSIP = sip.find((value: any) => value.frequency === data) || {}
		let frequencyText = SIP_FREQUENCY_OPTIONS.find((val) => val.value === data)
		setInstallmentAmount(selectedSIP.amountMin || 0)
		setNumberOfInstallments(selectedSIP.installmentsMin || 0)
		setSelectedSIPScheme({ ...selectedSIPScheme, numberOfInstallments: selectedSIP.installmentsMin || 0, ...selectedSIP, frequencyText: frequencyText?.name || "" })
	}

	const handleMandateChange = (data: any) => {
		setSelectedSIPScheme(() => {
			let selectedMandate: any = member?.mandates?.find((mandate: any) => mandate.id === data)
			setSelectedMandate(selectedMandate)
			return { ...selectedSIPScheme, 
				mandateId: selectedMandate?.id,
				mandateName: selectedMandate?.mandateName,
				bankAccountName: selectedMandate?.bankAccountName,
				bankAccountNumber: selectedMandate?.bankAccountNumber,
			}
		})
	}

	const handleNavigateConfirmOrder = () => {
		useOrdersStore.getState().setCurrentOrders([{
			investmentType: ORDER_TYPE.SIP,
			fund: fund,
			selectedSIPScheme: selectedSIPScheme,
			amount: installmentAmount,
			installments: numberOfInstallments
		}])
		onProceed()
	}

	const handleNumberOfInstallmentsChange = (data: any) => {
		setNumberOfInstallments(data)
		setSelectedSIPScheme({ ...selectedSIPScheme, numberOfInstallments: data })
	}

	return (
		<Surface className="p-4">
			{/* Fund Header */}
			<VStack space="2xl">
				<IndividualFundHeader fund={fund || {}} />
				<Divider />

				<SectionBox title={"Mandate"}>
					<VStack>
						<Select selectedValue={selectedSIPScheme?.mandateId} onValueChange={handleMandateChange}>
							<SelectTrigger className={`border rounded px-3 py-2 text-base`}>
								<SelectInput placeholder="Select Mandate" />
							</SelectTrigger>
							<SelectPortal>
								<SelectBackdrop />
								<SelectContent>
									{member?.mandates?.map((opt: any) => (
										<SelectItem key={opt.id} value={opt.id} label={`${opt.mandateName} - ${opt.bankAccountName}`} />
									))}
								</SelectContent>
							</SelectPortal>
						</Select>
					</VStack>
				</SectionBox>
				<SectionBox title={"Frequency"}>
					<Select selectedValue={frequency} onValueChange={handleFrequencyChange}>
	                    <SelectTrigger className={`border rounded px-3 py-2 text-base`}>
	                        <SelectInput placeholder="Select Frequency" />
	                    </SelectTrigger>
	                    <SelectPortal>
	                        <SelectBackdrop />
	                        <SelectContent>
	                            {sipFrequenciesForFund.map((opt: any) => (
	                                <SelectItem key={opt.value} value={opt.value} label={opt.name} />
	                            ))}
	                        </SelectContent>
	                    </SelectPortal>
	                </Select>
				</SectionBox>

				<SectionBox title={"Installment Amount"}>
					<HStack space="md" style={styles.inputTextStyle}>
						<Input className="w-3/4">
					        <InputField keyboardType="numeric" style={styles.amountValue} placeholder={"Enter Installment Amount"} value={`${constants.CURRENCY_SYMBOL}${installmentAmount ? installmentAmount : ""}`} onChangeText={(data) => setInstallmentAmount(Number(data.replace(/₹/g, "")))} />
					    </Input>

						<Pressable onPress={() => setInstallmentAmount(installmentAmount + 500)}><Text style={styles.amountAdd}>+ 500</Text></Pressable>
					</HStack>
					{
						selectedSIPScheme && <Text style={styles.amountDesc}>Min. {constants.CURRENCY_SYMBOL}{selectedSIPScheme?.amountMin} (multiple of {constants.CURRENCY_SYMBOL}{selectedSIPScheme?.amountMultiples}) (Min. {selectedSIPScheme.installmentsMin} installments)</Text>
					}
				</SectionBox>

				<SectionBox title={"Installments"}>
					<HStack space="md" style={styles.inputTextStyle}>
						<Input className="w-3/4">
					        <InputField keyboardType="numeric" style={numberOfInstallments ? styles.amountValue : ""} placeholder={"Enter Installments"} value={numberOfInstallments ? `${numberOfInstallments}` : ""} onChangeText={(data) => handleNumberOfInstallmentsChange(Number(data))} />
					    </Input>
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
	amountDesc: {
		fontSize: 12,
		color: '#888',
		marginTop: 4,
	},
});
