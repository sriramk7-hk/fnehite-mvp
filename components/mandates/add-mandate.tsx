import React from 'react';
import { View } from 'react-native';
import { VStack } from '@/components/ui/vstack';
import { ThemedText } from '@/components/themed-text';
import { ThemedInput } from '@/components/themed-input';
import { Button, ButtonText } from '@/components/ui/button';
import { Select, SelectTrigger, SelectInput, SelectPortal, SelectBackdrop, SelectContent, SelectItem } from '@/components/ui/select';
import { SectionBox } from '@/components/section-box';
import { Input, InputField } from '@/components/ui/input';

interface AddMandateProps {
	banks: Array<any>;
	selectedBankAccount: string | undefined;
	setSelectedBankAccount: (v: string) => void;
	maxAmount: string;
	setMaxAmount: (v: string) => void;
    mandateName: string;
    setMandateName: (v: string) => void;
	onCreatePress: () => void;
	isLoading: boolean;
}

export default function AddMandate({
	banks,
	selectedBankAccount,
	setSelectedBankAccount,
	maxAmount,
	setMaxAmount,
    setMandateName,
    mandateName,
	onCreatePress,
	isLoading,
}: AddMandateProps) {
	return (
		<View>
			<VStack space="xl">
				<ThemedText type="title" themed>Create Mandate</ThemedText>
				<VStack space="lg" className="w-full">
                    <SectionBox title={"Mandate Name (Optional)"}>
                        <Input>
                            <InputField placeholder="Enter mandate name"
                                value={mandateName}
                                onChangeText={setMandateName} />
                        </Input>
                    </SectionBox>
                    <SectionBox title={"Bank Account"}>
                        <Select selectedValue={selectedBankAccount} onValueChange={setSelectedBankAccount} placeholder="Select bank account">
                            <SelectTrigger className={`border rounded px-3 py-2 text-base`}>
                                <SelectInput placeholder="Select bank account" />
                            </SelectTrigger>
                            <SelectPortal>
                                <SelectBackdrop />
                                <SelectContent>
                                    {banks.map((bank) => (
                                        <SelectItem key={bank.accountNumber} label={`${bank.bankName} (${bank.accountNumber})`} value={bank.id} />
                                    ))}
                                </SelectContent>
                            </SelectPortal>
                        </Select>
                    </SectionBox>
                    <SectionBox title={"Max Amount"}>
                        <Input>
                            <InputField placeholder="Enter max amount"
                                value={maxAmount}
                                onChangeText={setMaxAmount}
                                keyboardType="numeric" />
                        </Input>
                    </SectionBox>
				</VStack>
				<Button onPress={onCreatePress} disabled={isLoading}>
					<ButtonText>{isLoading ? 'Creating...' : 'Create Mandate'}</ButtonText>
				</Button>
			</VStack>
		</View>
	);
}
