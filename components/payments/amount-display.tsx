import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { THEME_COLORS } from '@/constants/theme';
import constants from '@/constants/constants';
import { formatWithCommas } from '@/utils/util';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

type Props = {
	amount: string | number;
	label?: string;
	error?: string | null;
	hint?: string | null;
};

export function AmountDisplay({ amount, label = 'Investment amount', error, hint }: Props) {
	const theme = useFinhiteTheme();
	const errorStyle = error ? { color: theme.danger } : undefined;
	const amountStr = String(amount ?? '');
	const isZero = !amountStr || amountStr === '0';

	const [wholePart, decimalPart] = amountStr.split('.');
	const wholeNumber = Number(wholePart || '0');
	const formattedWhole = isZero ? '0' : formatWithCommas(wholeNumber);
	const shown = isZero
		? '0'
		: decimalPart !== undefined
		? `${formattedWhole}.${decimalPart}`
		: formattedWhole;

	const cursorOpacity = useRef(new Animated.Value(1)).current;
	useEffect(() => {
		const loop = Animated.loop(
			Animated.sequence([
				Animated.timing(cursorOpacity, { toValue: 0, duration: 500, useNativeDriver: true }),
				Animated.timing(cursorOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
			])
		);
		loop.start();
		return () => loop.stop();
	}, [cursorOpacity]);

	return (
		<View style={styles.wrap}>
			<Text style={styles.label}>{label}</Text>
			<View style={styles.row}>
				<Text style={[styles.currency, isZero && styles.dim, errorStyle]}>
					{constants.CURRENCY_SYMBOL}
				</Text>
				<Text style={[styles.amount, isZero && styles.dim, errorStyle]} numberOfLines={1} adjustsFontSizeToFit>
					{shown}
				</Text>
				<Animated.View style={[styles.cursor, { opacity: cursorOpacity }]} />
			</View>
			{hint ? <Text style={styles.helper}>{hint}</Text> : null}
			{error ? <Text accessibilityLiveRegion="polite" style={[styles.helper, errorStyle]}>{error}</Text> : null}
		</View>
	);
}

const styles = StyleSheet.create({
	helper: {
		fontSize: 12,
		color: '#64748b',
		textAlign: 'center',
		marginTop: 6,
	},
	wrap: {
		alignItems: 'center',
		paddingVertical: 8,
	},
	label: {
		fontSize: 13,
		color: '#94a3b8',
		fontWeight: '600',
		marginBottom: 8,
	},
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
	},
	currency: {
		fontSize: 34,
		fontWeight: '700',
		color: '#0f172a',
		marginRight: 4,
	},
	amount: {
		fontSize: 44,
		fontWeight: '800',
		color: '#0f172a',
		lineHeight: 52,
		letterSpacing: -1,
	},
	dim: {
		color: '#cbd5e1',
	},
	cursor: {
		width: 2,
		height: 36,
		backgroundColor: THEME_COLORS[500],
		marginLeft: 2,
		borderRadius: 1,
	},
});
