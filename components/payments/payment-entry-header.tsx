import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { IndividualFundHeader } from '@/components/portfolio/individual-fund-header';

type Props = {
	title: string;
	fund?: any;
	subtitle?: string;
	onBack?: () => void;
};

export function PaymentEntryHeader({ title, fund, subtitle, onBack }: Props) {
	const router = useRouter();
	const handleBack = () => {
		if (onBack) return onBack();
		if (router.canGoBack()) router.back();
	};

	return (
		<HStack space="md" className="items-start" style={styles.container}>
			<Pressable onPress={handleBack} style={styles.backBtn} hitSlop={8}>
				<ChevronLeft size={20} color="#0f172a" />
			</Pressable>
			<VStack className="flex-1" space="xs">
				<Text style={styles.title}>{title}</Text>
				{fund ? (
					<IndividualFundHeader fund={fund} variant="compact" />
				) : subtitle ? (
					<Text style={styles.subtitle} numberOfLines={2}>
						{subtitle}
					</Text>
				) : null}
			</VStack>
		</HStack>
	);
}

const styles = StyleSheet.create({
	container: {
		paddingVertical: 4,
	},
	backBtn: {
		width: 36,
		height: 36,
		borderRadius: 18,
		backgroundColor: '#ffffff',
		borderWidth: 1,
		borderColor: '#e2e8f0',
		alignItems: 'center',
		justifyContent: 'center',
	},
	title: {
		fontSize: 20,
		fontWeight: '800',
		color: '#0f172a',
		lineHeight: 24,
	},
	subtitle: {
		fontSize: 13,
		color: '#64748b',
		fontWeight: '400',
	},
});
