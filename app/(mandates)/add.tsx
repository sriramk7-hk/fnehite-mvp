
import React, { useState } from 'react';
import AddMandate from '@/components/mandates/add-mandate';
import { useMutation } from '@tanstack/react-query';
import { createMandate, authorizeMandate } from '@/api/mandates';
import { useMessage } from '@/context/MessageContext';
import { useMembersStore } from '@/stores/membersStore';
import { useRouter } from 'expo-router';
import { MANDATE_DEFAULT_MAX_AMOUNT } from '@/constants/constants';
import { ScreenLayout } from '@/components/ui/screen-layout';
import * as WebBrowser from 'expo-web-browser';

export default function AddMandateScreen() {
	const { showMessage } = useMessage();
	const currentMember = useMembersStore((s) => s.currentMember);
	const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);
	const router = useRouter();

	const [selectedBankAccount, setSelectedBankAccount] = useState<string | undefined>(undefined);
    const [mandateName, setMandateName] = useState<string>('');
	const [maxAmount, setMaxAmount] = useState<string>(MANDATE_DEFAULT_MAX_AMOUNT.toString());

	const banks = currentMember?.banks || [];

	const createMutation = useMutation({
		mutationFn: async (payload: any) => {
			const mandate = await createMandate(payload);
			return mandate;
		},
		onSuccess: async (data) => {
			if (!selectedBankAccount) return;
			// Add mandate to the member's mandates array
			const mandate = data?.mandate || {}
			const updatedMandates = [...(currentMember?.mandates || []), mandate];
			updateCurrentMember({ mandates: updatedMandates });
			showMessage({ type: 'success', message: 'Mandate created and authorized' });
			await handleAuthorizeMandate(mandate.id);
			router.canGoBack() && router.back();
		},
		onError: (error: any) => {
			showMessage({ type: 'error', message: error.message || 'Failed to create mandate' });
		},
	});

	const handleAuthorizeMandate = async (mandateId: string) => {
		const resp = await authorizeMandate(mandateId);

		console.log(resp)
		if (resp && resp.authorizationUrl) {
			// Open the authorization URL in a webview or browser
			WebBrowser.openBrowserAsync(resp.authorizationUrl);
		}
	}
		

	const onCreatePress = () => {
		if (!selectedBankAccount) {
			showMessage({ type: 'error', message: 'Please select a bank account' });
			return;
		}
		if (!maxAmount || isNaN(Number(maxAmount))) {
			showMessage({ type: 'error', message: 'Please enter a valid max amount' });
			return;
		}
		createMutation.mutate({
			bankAccountId: selectedBankAccount,
			investorId: currentMember?.id,
			maxAmount: Number(maxAmount),
            mandateName: mandateName,
		});
	};

	return (
		<ScreenLayout>
			<AddMandate
				banks={banks}
				selectedBankAccount={selectedBankAccount}
				setSelectedBankAccount={setSelectedBankAccount}
				maxAmount={maxAmount}
				setMaxAmount={setMaxAmount}
                mandateName={mandateName}
                setMandateName={setMandateName}
				onCreatePress={onCreatePress}
				isLoading={createMutation.isPending}
			/>
		</ScreenLayout>
	);
}
