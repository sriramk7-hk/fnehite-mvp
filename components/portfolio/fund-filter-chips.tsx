import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { ChevronDown, SlidersHorizontal } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { THEME_COLORS } from '@/constants/theme';
import type { FundSubCategoryValue } from '@/enums/funds';
import { humanizeSubCategory, SUB_CATEGORY_ORDER } from '@/utils/fund-category';

type FundFilterChipsProps = {
	selected: FundSubCategoryValue | null;
	onSelect: (value: FundSubCategoryValue | null) => void;
	onOpenSort: () => void;
	sortLabel: string;
};

export function FundFilterChips({ selected, onSelect, onOpenSort, sortLabel }: FundFilterChipsProps) {
	return (
		<View style={styles.wrap}>
			<ScrollView
				horizontal
				showsHorizontalScrollIndicator={false}
				style={styles.scroll}
				contentContainerStyle={styles.row}
			>
				<Pressable onPress={onOpenSort} style={styles.iconChip} hitSlop={4}>
					<SlidersHorizontal size={16} color="#0f172a" />
				</Pressable>

				<Pressable onPress={onOpenSort} style={styles.chip} hitSlop={4}>
					<Text style={styles.chipText}>{sortLabel}</Text>
					<ChevronDown size={14} color="#0f172a" />
				</Pressable>

				{SUB_CATEGORY_ORDER.map((value) => {
					const isSelected = selected === value;
					return (
						<Pressable
							key={value}
							onPress={() => onSelect(isSelected ? null : value)}
							style={[styles.chip, isSelected && styles.chipSelected]}
						>
							<Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
								{humanizeSubCategory(value)}
							</Text>
						</Pressable>
					);
				})}

				<View style={styles.tailSpacer} />
			</ScrollView>
		</View>
	);
}

const styles = StyleSheet.create({
	wrap: {
		paddingBottom: 12,
	},
	scroll: {
		flexGrow: 0,
	},
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: 16,
		gap: 8,
	} as any,
	iconChip: {
		width: 44,
		height: 40,
		borderRadius: 20,
		borderWidth: 1,
		borderColor: '#e2e8f0',
		backgroundColor: '#ffffff',
		alignItems: 'center',
		justifyContent: 'center',
	},
	chip: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 6,
		height: 40,
		paddingHorizontal: 16,
		borderRadius: 20,
		borderWidth: 1,
		borderColor: '#e2e8f0',
		backgroundColor: '#ffffff',
	} as any,
	chipSelected: {
		borderColor: THEME_COLORS[500],
		backgroundColor: '#f0fdff',
	},
	chipText: {
		fontSize: 13,
		fontWeight: '600',
		color: '#0f172a',
	},
	chipTextSelected: {
		color: THEME_COLORS[500],
	},
	tailSpacer: {
		width: 8,
	},
});
