import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ArrowUpDown } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { formatWithCommas } from '@/utils/util';

type FundListCountBarProps = {
	total: number;
	onToggleReturnSort: () => void;
	returnSortActive: boolean;
	returnLabel?: string;
};

export function FundListCountBar({
	total,
	onToggleReturnSort,
	returnSortActive,
	returnLabel = '5Y Returns',
}: FundListCountBarProps) {
	return (
		<View style={styles.row}>
			<Text style={styles.count}>{formatWithCommas(total)} funds</Text>
			<Pressable onPress={onToggleReturnSort} hitSlop={6} style={styles.sortBtn}>
				<Text style={[styles.sortText, returnSortActive && styles.sortTextActive]}>
					{returnLabel}
				</Text>
				<ArrowUpDown
					size={14}
					color={returnSortActive ? '#0891b2' : '#64748b'}
				/>
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingHorizontal: 16,
		paddingVertical: 10,
		backgroundColor: '#f1f5f9',
	},
	count: {
		fontSize: 13,
		fontWeight: '600',
		color: '#0f172a',
	},
	sortBtn: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 4,
	} as any,
	sortText: {
		fontSize: 13,
		fontWeight: '600',
		color: '#64748b',
	},
	sortTextActive: {
		color: '#0891b2',
		textDecorationLine: 'underline',
	},
});
