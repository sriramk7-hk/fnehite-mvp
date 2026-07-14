import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/text';
import constants from '@/constants/constants';
import { formatWithCommas } from '@/utils/util';

type Props = {
	values: number[];
	onAdd: (delta: number) => void;
};

export function AmountQuickAddChips({ values, onAdd }: Props) {
	return (
		<View style={styles.row}>
			{values.map((v) => (
				<Pressable key={v} onPress={() => onAdd(v)} style={styles.chip}>
					<Text style={styles.chipText}>
						+ {constants.CURRENCY_SYMBOL}{formatWithCommas(v)}
					</Text>
				</Pressable>
			))}
		</View>
	);
}

const styles = StyleSheet.create({
	row: {
		flexDirection: 'row',
		justifyContent: 'center',
		flexWrap: 'wrap',
		gap: 10,
		marginTop: 12,
	} as any,
	chip: {
		backgroundColor: '#ffffff',
		borderWidth: 1,
		borderColor: '#e2e8f0',
		borderRadius: 999,
		paddingHorizontal: 16,
		paddingVertical: 8,
	},
	chipText: {
		fontSize: 13,
		color: '#0f172a',
		fontWeight: '600',
	},
});
