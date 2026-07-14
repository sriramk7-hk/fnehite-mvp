import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { Image as UIImage } from '@/components/ui/image';
import { InitialAvatar } from '@/components/ui/InitialsAvatar';
import type { Fund } from '@/types/fund';
import { humanizeSubCategory } from '@/utils/fund-category';
import { computeFiveYearReturn, formatReturnPct, returnColor } from '@/utils/fund-returns';

type FundListItemProps = {
	fund: Fund;
	onPress: (fund: Fund) => void;
	returnLabel?: string;
};

export function FundListItem({ fund, onPress, returnLabel = '5Y' }: FundListItemProps) {
	const returnPct = useMemo(() => computeFiveYearReturn(fund), [fund]);
	const color = returnColor(returnPct);
	const category = humanizeSubCategory(fund.subCategory);
	const rating = fund.rating ? `${fund.rating}★` : null;

	return (
		<TouchableOpacity activeOpacity={0.7} onPress={() => onPress(fund)}>
			<View style={styles.row}>
				<View style={styles.avatarWrap}>
					{fund.amcLogo ? (
						<UIImage source={fund.amcLogo} style={styles.logo} resizeMode="contain" />
					) : (
						<InitialAvatar name={fund.name} size={40} />
					)}
				</View>
				<View style={styles.info}>
					<Text style={styles.name} numberOfLines={2}>{fund.name}</Text>
					<Text style={styles.sub} numberOfLines={1}>
						{category}
						{rating ? ` · ${rating}` : ''}
					</Text>
				</View>
				<View style={styles.right}>
					<Text style={[styles.pct, { color }]} numberOfLines={1}>
						{formatReturnPct(returnPct)}
					</Text>
					<Text style={styles.period}>{returnLabel}</Text>
				</View>
			</View>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: 16,
		paddingVertical: 12,
		backgroundColor: '#ffffff',
		minHeight: 68,
	},
	avatarWrap: {
		width: 40,
		height: 40,
		alignItems: 'center',
		justifyContent: 'center',
	},
	logo: {
		width: 40,
		height: 40,
		borderRadius: 8,
		backgroundColor: '#ffffff',
	},
	info: {
		flex: 1,
		flexShrink: 1,
		paddingLeft: 12,
		paddingRight: 8,
		justifyContent: 'center',
	},
	name: {
		fontSize: 14,
		fontWeight: '700',
		color: '#0f172a',
		lineHeight: 18,
	},
	sub: {
		fontSize: 12,
		color: '#94a3b8',
		marginTop: 3,
		lineHeight: 15,
	},
	right: {
		width: 84,
		alignItems: 'flex-end',
		justifyContent: 'center',
	},
	pct: {
		fontSize: 14,
		fontWeight: '700',
	},
	period: {
		fontSize: 11,
		color: '#94a3b8',
		marginTop: 2,
	},
});
