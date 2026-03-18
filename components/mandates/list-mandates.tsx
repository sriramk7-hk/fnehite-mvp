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

export default function MandatesList() {
	const router = useRouter();
	const currentMember = useMembersStore((s) => s.currentMember);
	const mandates = currentMember?.mandates || [];

	const handleNavigateAddMandate = () => {
		router.push('/(mandates)/add');
	};

    console.log("Current Member Mandates:", mandates);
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
							<MandateCard key={m.id || i} {...m} />
						))
					)}
				</VStack>
			</VStack>
		</Surface>
	);
}
