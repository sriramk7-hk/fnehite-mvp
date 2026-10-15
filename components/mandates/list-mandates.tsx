import { cancelMandate, investorKeys } from '@/api/investors';
import { authorizeMandate, getMandateById } from '@/api/mandates';
import { ThemedText } from '@/components/themed-text';
import { HStack } from '@/components/ui/hstack';
import { NoData } from '@/components/ui/no-data';
import { Surface } from '@/components/ui/surface';
import TouchableOpacityLink from '@/components/ui/touchableopacitylink';
import { VStack } from '@/components/ui/vstack';
import { useMessage } from '@/context/MessageContext';
import { useMembersStore } from '@/stores/membersStore';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import React from 'react';
import { Alert } from 'react-native';
import MandateCard from './mandate-card';

export default function MandatesList() {
	const router = useRouter();
	const currentMember = useMembersStore((s) => s.currentMember);
	const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);
	const mandates = currentMember?.mandates || [];
	const queryClient = useQueryClient();
	const { showMessage } = useMessage();

	const handleNavigateAddMandate = () => {
		router.push('/(mandates)/add');
	};

	const cancelMutation = useMutation({
		mutationFn: (mandateId: string) => cancelMandate(mandateId),
		onSuccess: (_, mandateId) => {
			showMessage({ message: "AutoPay cancelled successfully", type: "success" });
			if (currentMember) {
				updateCurrentMember({
					mandates: currentMember.mandates?.filter(m => m.id !== mandateId)
				});
			}
			queryClient.invalidateQueries({ queryKey: investorKeys.all });
		},
		onError: (error: any) => {
			showMessage({ message: error.message || "Failed to cancel AutoPay", type: "error" });
		}
	});

    const handleResume = async (mandateId: string) => {
        try {
            const response = await authorizeMandate(mandateId);
            if (response.authorizationUrl) await WebBrowser.openBrowserAsync(response.authorizationUrl);
            const result = await getMandateById(mandateId);
            const current = useMembersStore.getState().currentMember;
            if (current?.id === currentMember?.id) updateCurrentMember({ mandates: current?.mandates?.map(m => m.id === mandateId ? result.mandate : m) });
            void queryClient.invalidateQueries({ queryKey: investorKeys.all });
        } catch (error: any) { showMessage({ type: 'error', message: error.message || 'AutoPay confirmation is pending.' }); }
    };

	const handleCancel = (mandateId: string, mandateName?: string) => {
		Alert.alert(
			"Cancel AutoPay",
			`Are you sure you want to cancel the AutoPay ${mandateName ? `"${mandateName}"` : ""}? This action cannot be undone.`,
			[
				{ text: "No", style: "cancel" },
				{ text: "Yes, Cancel", style: "destructive", onPress: () => cancelMutation.mutate(mandateId) }
			]
		);
	};

	return (
		<Surface className="p-4">
			<VStack space="lg">
				<HStack className="items-center justify-between">
					<ThemedText type="subtitle" themed>AutoPays</ThemedText>
					<TouchableOpacityLink badge text={mandates.length > 0 ? 'Add another AutoPay' : 'Add AutoPay'} onPress={handleNavigateAddMandate} />
				</HStack>
				<VStack space="sm">
					{mandates.length === 0 ? (
						<NoData message="No AutoPays found. Press the Add AutoPay button to create your first AutoPay." />
					) : (
						mandates.map((m, i) => (
							<MandateCard
								key={m.id || i}
								{...m}
								onCancel={() => handleCancel(m.id, m.mandateName)}
                                onResume={() => void handleResume(m.id)}
								isPending={cancelMutation.isPending}
							/>
						))
					)}
				</VStack>
			</VStack>
		</Surface>
	);
}
