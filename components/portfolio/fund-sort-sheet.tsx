import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Check } from 'lucide-react-native';
import {
	Actionsheet,
	ActionsheetBackdrop,
	ActionsheetContent,
	ActionsheetDragIndicator,
	ActionsheetDragIndicatorWrapper,
} from '@/components/ui/actionsheet';
import { Text } from '@/components/ui/text';
import { THEME_COLORS } from '@/constants/theme';

export type FundSortOption = {
	id: string;
	label: string;
	sortBy: 'name';
	sortDir: 'asc' | 'desc';
};

export const FUND_SORT_OPTIONS: FundSortOption[] = [
	{ id: 'name_asc', label: 'Name (A → Z)', sortBy: 'name', sortDir: 'asc' },
	{ id: 'name_desc', label: 'Name (Z → A)', sortBy: 'name', sortDir: 'desc' },
];

type FundSortSheetProps = {
	isOpen: boolean;
	onClose: () => void;
	selectedId: string;
	onSelect: (option: FundSortOption) => void;
};

export function FundSortSheet({ isOpen, onClose, selectedId, onSelect }: FundSortSheetProps) {
	return (
		<Actionsheet isOpen={isOpen} onClose={onClose}>
			<ActionsheetBackdrop />
			<ActionsheetContent>
				<ActionsheetDragIndicatorWrapper>
					<ActionsheetDragIndicator />
				</ActionsheetDragIndicatorWrapper>
				<View style={styles.body}>
					<Text style={styles.heading}>Sort by</Text>
					{FUND_SORT_OPTIONS.map((opt) => {
						const active = opt.id === selectedId;
						return (
							<Pressable
								key={opt.id}
								onPress={() => onSelect(opt)}
								style={styles.row}
							>
								<Text style={[styles.label, active && styles.labelActive]}>{opt.label}</Text>
								{active ? <Check size={18} color={THEME_COLORS[500]} /> : null}
							</Pressable>
						);
					})}
				</View>
			</ActionsheetContent>
		</Actionsheet>
	);
}

const styles = StyleSheet.create({
	body: {
		width: '100%',
		paddingHorizontal: 8,
		paddingTop: 8,
		paddingBottom: 16,
	},
	heading: {
		fontSize: 13,
		fontWeight: '700',
		color: '#94a3b8',
		letterSpacing: 1,
		paddingHorizontal: 8,
		paddingBottom: 8,
		textTransform: 'uppercase',
	},
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingHorizontal: 12,
		paddingVertical: 14,
		borderRadius: 10,
	},
	label: {
		fontSize: 15,
		color: '#0f172a',
	},
	labelActive: {
		fontWeight: '700',
		color: THEME_COLORS[500],
	},
});
