import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import { THEME_COLORS } from '@/constants/theme';

const CART_TEXT_COLOR = '#0891b2';

type Props = {
	onAddToCart: () => void;
	onProceed: () => void;
	proceedLabel: string;
	disabled?: boolean;
	isCartPending?: boolean;
	isProceedPending?: boolean;
};

export function PaymentEntryFooter({
	onAddToCart,
	onProceed,
	proceedLabel,
	disabled,
	isCartPending,
	isProceedPending,
}: Props) {
	return (
		<View style={styles.row}>
			<Button
				variant="solid"
				onPress={onAddToCart}
				isDisabled={disabled || isCartPending}
				style={styles.cartBtn}
			>
				{isCartPending && <ButtonSpinner color={CART_TEXT_COLOR} />}
				<ButtonText style={styles.cartText}>Add to cart</ButtonText>
			</Button>
			<Button
				variant="solid"
				onPress={onProceed}
				isDisabled={disabled || isProceedPending}
				style={styles.proceedBtn}
			>
				{isProceedPending && <ButtonSpinner color="#fff" />}
				<ButtonText style={styles.proceedText}>{proceedLabel}</ButtonText>
			</Button>
		</View>
	);
}

const styles = StyleSheet.create({
	row: {
		flexDirection: 'row',
		gap: 10,
		paddingTop: 10,
	} as any,
	cartBtn: {
		flex: 1,
		height: 52,
		borderRadius: 12,
		backgroundColor: '#cffafe',
	},
	cartText: {
		color: CART_TEXT_COLOR,
		fontWeight: '700',
	},
	proceedBtn: {
		flex: 1,
		height: 52,
		borderRadius: 12,
		backgroundColor: THEME_COLORS[500],
	},
	proceedText: {
		color: '#ffffff',
		fontWeight: '700',
	},
});
