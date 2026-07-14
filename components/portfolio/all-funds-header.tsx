import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { Text } from '@/components/ui/text';

type AllFundsHeaderProps = {
	title: string;
	onBack: () => void;
};

export function AllFundsHeader({ title, onBack }: AllFundsHeaderProps) {
	return (
		<View style={styles.row}>
			<Pressable onPress={onBack} style={styles.backBtn} hitSlop={8}>
				<ChevronLeft size={22} color="#0f172a" />
			</Pressable>
			<Text style={styles.title}>{title}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: 16,
		paddingTop: 8,
		paddingBottom: 12,
	},
	backBtn: {
		width: 36,
		height: 36,
		borderRadius: 18,
		borderWidth: 1,
		borderColor: '#e2e8f0',
		backgroundColor: '#ffffff',
		alignItems: 'center',
		justifyContent: 'center',
		marginRight: 12,
	},
	title: {
		fontSize: 22,
		fontWeight: '800',
		color: '#0f172a',
	},
});
