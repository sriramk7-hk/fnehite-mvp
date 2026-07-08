import React, { useState } from 'react';
import { StyleSheet, Pressable, View, Text as RNText } from 'react-native';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { Divider } from '@/components/ui/divider';
import { useFundStore, useOrdersStore } from '@/stores';
import { Surface } from "@/components/ui/surface";
import { Button, ButtonText } from "@/components/ui/button";
import { IndividualFundHeader } from "@/components/portfolio/individual-fund-header";
import { NumPad } from "@/components/ui/numpad";
import { ORDER_TYPE } from '@/constants/fund';
import constants from "@/constants/constants";

const PRESET_AMOUNTS = [500, 1000, 5000];

export default function LumpsumInvestment({ onProceed }: { onProceed: () => void }) {
	const [amountStr, setAmountStr] = useState('');

	const fund = useFundStore.getState().currentFund;
	const lumpsum = fund.lumpsum || {};
	const amount = parseFloat(amountStr) || 0;

	const handleKey = (key: string) => {
		if (key === '⌫') {
			setAmountStr(prev => prev.slice(0, -1));
		} else if (key === '.') {
			if (!amountStr.includes('.')) {
				setAmountStr(prev => (prev || '0') + '.');
			}
		} else {
			setAmountStr(prev => {
				const next = prev + key;
				const parts = next.split('.');
				if (parts[1]?.length > 2) return prev;
				return next;
			});
		}
	};

	const handlePreset = (val: number) => setAmountStr(String(val));

	const displayAmount = amountStr
		? `${constants.CURRENCY_SYMBOL}${amountStr}`
		: `${constants.CURRENCY_SYMBOL}0`;

	const handleNavigateConfirmOrder = () => {
		useOrdersStore.getState().setCurrentOrders([{
			investmentType: ORDER_TYPE.LUMPSUM,
			fund,
			amount,
		}]);
		onProceed();
	};

	return (
		<Surface style={styles.container}>
			<IndividualFundHeader fund={fund} />
			<Divider style={styles.divider} />

			{/* Amount display */}
			<View style={styles.amountCard}>
				<RNText style={styles.amountText} numberOfLines={1} adjustsFontSizeToFit>
					{displayAmount}
				</RNText>
				{lumpsum.min_investment ? (
					<Text style={styles.minLabel}>
						Min {constants.CURRENCY_SYMBOL}{lumpsum.min_investment}
					</Text>
				) : null}
			</View>

			{/* Preset chips + +500 */}
			<View style={styles.presetsRow}>
				{PRESET_AMOUNTS.map(val => (
					<Pressable
						key={val}
						style={[styles.preset, amount === val && styles.presetActive]}
						onPress={() => handlePreset(val)}
					>
						<Text style={[styles.presetText, amount === val && styles.presetTextActive]}>
							{constants.CURRENCY_SYMBOL}{val}
						</Text>
					</Pressable>
				))}
			</View>

			<NumPad onKey={handleKey} />

			<Button
				style={styles.proceedBtn}
				onPress={handleNavigateConfirmOrder}
				isDisabled={amount <= 0}
			>
				<ButtonText>Proceed To Buy</ButtonText>
			</Button>
		</Surface>
	);
}

const styles = StyleSheet.create({
	container: {
		padding: 16,
	},
	divider: {
		marginVertical: 10,
	},
	amountCard: {
		backgroundColor: '#f8fafc',
		borderRadius: 16,
		paddingVertical: 24,
		paddingHorizontal: 24,
		alignItems: 'center',
		justifyContent: 'center',
		width: '100%',
		borderWidth: 1,
		borderColor: '#e2e8f0',
		marginVertical: 12,
		minHeight: 110,
	},
	amountText: {
		fontSize: 44,
		fontWeight: '700',
		color: '#0f172a',
		letterSpacing: -1,
		lineHeight: 54,
		textAlign: 'center',
	},
	minLabel: {
		fontSize: 13,
		color: '#94a3b8',
		marginTop: 6,
	},
	presetsRow: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		justifyContent: 'center',
		gap: 8,
		marginBottom: 16,
	},
	preset: {
		borderWidth: 1.5,
		borderColor: '#cbd5e1',
		borderRadius: 10,
		paddingHorizontal: 14,
		paddingVertical: 9,
		backgroundColor: '#fff',
	},
	presetActive: {
		borderColor: '#0f172a',
		backgroundColor: '#f1f5f9',
	},
	presetText: {
		fontSize: 14,
		color: '#64748b',
		fontWeight: '500',
	},
	presetTextActive: {
		color: '#0f172a',
		fontWeight: '700',
	},
	addChip: {
		borderWidth: 1.5,
		borderColor: '#0f172a',
		borderRadius: 10,
		paddingHorizontal: 14,
		paddingVertical: 9,
		backgroundColor: '#fff',
	},
	addChipText: {
		fontSize: 14,
		color: '#0f172a',
		fontWeight: '600',
	},
	proceedBtn: {
		borderRadius: 32,
		marginTop: 14,
	},
});
