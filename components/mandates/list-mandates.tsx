import React from 'react';
import { View } from 'react-native';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { ThemedText } from '@/components/themed-text';
import TouchableOpacityLink from '@/components/ui/touchableopacitylink';
import MandateCard from './mandate-card';
import { useMembersStore } from '@/stores/membersStore';
import { useRouter } from 'expo-router';
import { Surface } from '@/components/ui/surface';
import { NoData } from '@/components/ui/no-data';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { cancelMandate, investorKeys } from '@/api/investors';
import { useMessage } from '@/context/MessageContext';
import { Alert } from 'react-native';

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
			showMessage({ message: "Mandate cancelled successfully", type: "success" });
			if (currentMember) {
				updateCurrentMember({
					mandates: currentMember.mandates?.filter(m => m.id !== mandateId)
				});
			}
			queryClient.invalidateQueries({ queryKey: investorKeys.all });
		},
		onError: (error: any) => {
			showMessage({ message: error.message || "Failed to cancel mandate", type: "error" });
		}
	});

	const handleCancel = (mandateId: string, mandateName?: string) => {
		Alert.alert(
			"Cancel Mandate",
			`Are you sure you want to cancel the mandate ${mandateName ? `"${mandateName}"` : ""}? This action cannot be undone.`,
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
					<ThemedText type="subtitle" themed>Mandates</ThemedText>
					<TouchableOpacityLink badge text={mandates.length > 0 ? 'Add another mandate' : 'Add mandate'} onPress={handleNavigateAddMandate} />
				</HStack>
				<VStack space="sm">
					{mandates.length === 0 ? (
						<NoData message="No mandates found. Press the Add mandate button to create your first mandate." />
					) : (
						mandates.map((m, i) => (
							<MandateCard
								key={m.id || i}
								{...m}
								onCancel={() => handleCancel(m.id, m.mandateName)}
								isPending={cancelMutation.isPending}
							/>
						))
					)}
				</VStack>
			</VStack>
		</Surface>
	);
}
