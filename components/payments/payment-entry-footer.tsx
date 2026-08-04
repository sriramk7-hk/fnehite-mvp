import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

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
	const theme = useFinhiteTheme();

	return (
		<View style={styles.row}>
			<Button
				variant="solid"
				onPress={onAddToCart}
				isDisabled={disabled || isCartPending}
				style={[styles.btn, { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: theme.primary }]}
			>
				{isCartPending && <ButtonSpinner color={theme.primary} />}
				<ButtonText style={{ color: theme.primary, fontWeight: '700' }}>Add to cart</ButtonText>
			</Button>
			<Button
				variant="solid"
				onPress={onProceed}
				isDisabled={disabled || isProceedPending}
				style={[styles.btn, { backgroundColor: theme.primary }]}
			>
				{isProceedPending && <ButtonSpinner color={theme.onPrimary} />}
				<ButtonText style={{ color: theme.onPrimary, fontWeight: '700' }}>{proceedLabel}</ButtonText>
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
	btn: {
		flex: 1,
		height: 52,
		borderRadius: 12,
	},
});
