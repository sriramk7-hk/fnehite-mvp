import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { Delete } from 'lucide-react-native';

type NumPadProps = {
	onKey: (key: string) => void;
};

const ROWS: string[][] = [
	['1', '2', '3'],
	['4', '5', '6'],
	['7', '8', '9'],
	['.', '0', '⌫'],
];

export function NumPad({ onKey }: NumPadProps) {
	return (
		<View style={styles.container}>
			{ROWS.map((row, ri) => (
				<View key={ri} style={styles.row}>
					{row.map((key) => {
						const isDecimal = key === '.';
						const isBackspace = key === '⌫';
						return (
							<Pressable
								key={key}
								style={styles.key}
								android_ripple={{ color: '#e2e8f0', borderless: true }}
								onPress={() => onKey(key)}
							>
								{isBackspace ? (
									<Delete size={26} color="#0f172a" strokeWidth={2} />
								) : (
									<Text
										style={[
											styles.keyLabel,
											isDecimal && styles.keyLabelMuted,
										]}
									>
										{key}
									</Text>
								)}
							</Pressable>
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
		backgroundColor: '#ffffff',
		paddingVertical: 6,
	},
	row: {
		flexDirection: 'row',
		alignItems: 'stretch',
		width: '100%',
	},
	key: {
		width: '33.3333%',
		height: 60,
		alignItems: 'center',
		justifyContent: 'center',
	},
	keyLabel: {
		fontSize: 28,
		fontWeight: '600',
		color: '#0f172a',
		textAlign: 'center',
		includeFontPadding: false,
	},
	keyLabelMuted: {
		color: '#94a3b8',
	},
});
