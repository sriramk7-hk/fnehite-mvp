import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { THEME_COLORS } from '@/constants/theme';
import { Pressable } from '@/components/ui/pressable';

type NumPadProps = {
	onKey: (key: string) => void;
};

const ROWS = [
	['1', '2', '3'],
	['4', '5', '6'],
	['7', '8', '9'],
	['.', '0', '⌫'],
];

export function NumPad({ onKey }: NumPadProps) {
	const [pressedKey, setPressedKey] = useState<string | null>(null);

	return (
		<View style={styles.container}>
			{ROWS.map((row, ri) => (
				<View key={ri} style={styles.row}>
					{row.map((key, ki) => {
						const isDecimal = key === '.';
						const isPressed = pressedKey === key;
						return (
							<View
								key={key}
								style={[
									styles.cell,
									ki === 0 && styles.firstCell,
									ki === 2 && styles.lastCell,
								]}
							>
								<Pressable
									style={[
										styles.key,
										isDecimal && styles.keyGhost,
										isPressed && !isDecimal && styles.keyPressed,
									]}
									onPressIn={() => setPressedKey(key)}
									onPressOut={() => setPressedKey(null)}
									onPress={() => onKey(key)}
								>
									<Text
										style={[
											styles.keyLabel,
											isDecimal && styles.keyLabelMuted,
											key === '⌫' && styles.keyLabelAccent,
											isPressed && !isDecimal && styles.keyLabelOnPressed,
										]}
									>
										{key}
									</Text>
								</Pressable>
							</View>
						);
					})}
				</View>
			))}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		width: '100%',
	},
	row: {
		flexDirection: 'row',
		width: '100%',
		marginBottom: 8,
	},
	cell: {
		flex: 1,
		paddingHorizontal: 4,
	},
	firstCell: {
		paddingLeft: 0,
	},
	lastCell: {
		paddingRight: 0,
	},
	key: {
		backgroundColor: THEME_COLORS[50],
		borderRadius: 12,
		height: 56,
		alignItems: 'center',
		justifyContent: 'center',
		borderWidth: 1.5,
		borderColor: THEME_COLORS[300],
		shadowColor: THEME_COLORS[500],
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.15,
		shadowRadius: 3,
		elevation: 2,
	},
	keyGhost: {
		backgroundColor: 'transparent',
		borderColor: 'transparent',
		shadowOpacity: 0,
		elevation: 0,
	},
	keyPressed: {
		backgroundColor: THEME_COLORS[500],
		borderColor: THEME_COLORS[500],
	},
	keyLabel: {
		fontSize: 24,
		fontWeight: '600',
		color: THEME_COLORS[500],
		textAlign: 'center',
		lineHeight: 30,
	},
	keyLabelMuted: {
		color: '#94a3b8',
	},
	keyLabelAccent: {
		color: THEME_COLORS[500],
	},
	keyLabelOnPressed: {
		color: '#ffffff',
	},
});
