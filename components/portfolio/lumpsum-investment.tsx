import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Info } from 'lucide-react-native';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { useFundStore, useOrdersStore, useMembersStore } from '@/stores';
import { NumPad } from '@/components/ui/numpad';
import { ORDER_TYPE } from '@/constants/fund';
import { useCartStore } from '@/stores/cart-store';
import { CART_MODE, CART_ITEM_TYPE, CART_COPY, type CartAddErrorType } from '@/constants/cart';
import CartModeConflictDrawer from '@/components/cart/cart-mode-conflict-drawer';
import { useMessage } from '@/context/MessageContext';
import { PaymentEntryHeader } from '@/components/payments/payment-entry-header';
import { AmountDisplay } from '@/components/payments/amount-display';
import { AmountQuickAddChips } from '@/components/payments/amount-quick-add-chips';
import { PaymentEntryFooter } from '@/components/payments/payment-entry-footer';

const PRESET_ADDS = [5000, 10000, 30000];

function nextBusinessDay(from: Date) {
	const d = new Date(from);
	do {
		d.setDate(d.getDate() + 1);
	} while (d.getDay() === 0 || d.getDay() === 6);
	return d;
}

function formatDayMonth(d: Date) {
	const day = d.getDate();
	const month = d.toLocaleString('en-US', { month: 'short' });
	return `${day} ${month}`;
}

export default function LumpsumInvestment({ onProceed }: { onProceed: () => void }) {
	const [amountStr, setAmountStr] = useState('');
	const [conflict, setConflict] = useState<CartAddErrorType | null>(null);
	const { showMessage } = useMessage();
	const addToCart = useCartStore((s) => s.addItem);
	const clearCart = useCartStore((s) => s.clear);
	const currentMember = useMembersStore((s) => s.currentMember);

	const fund = useFundStore((s) => s.currentFund);
	const amount = parseFloat(amountStr) || 0;

	const navLabel = useMemo(() => formatDayMonth(nextBusinessDay(new Date())), []);

	const handleAddDelta = (delta: number) => {
		const next = (parseFloat(amountStr) || 0) + delta;
		setAmountStr(String(next));
	};

	const handleKey = (key: string) => {
		if (key === '⌫') {
			setAmountStr((prev) => prev.slice(0, -1));
			return;
		}
		if (key === '.') {
			setAmountStr((prev) => (prev.includes('.') ? prev : (prev || '0') + '.'));
			return;
		}
		setAmountStr((prev) => {
			const next = prev + key;
			const parts = next.split('.');
			if (parts[1]?.length > 2) return prev;
			return next;
		});
	};

	const handleAddToCart = () => {
		if (!currentMember?.id || amount <= 0) return;
		const result = addToCart(
			{
				itemId: '',
				mode: CART_MODE.LUMPSUM,
				type: CART_ITEM_TYPE.FUND,
				displayName: fund?.name || 'Fund',
				amcLogo: fund?.amcLogo,
				isin: fund.isin,
				amount,
			},
			String(currentMember.id)
		);
		if (result.ok) {
			showMessage({ message: CART_COPY.ADDED_TOAST, type: 'success' });
			setAmountStr('');
		} else {
			setConflict(result.reason);
		}
	};

	const handleClearAndRetry = () => {
		clearCart();
		setConflict(null);
		handleAddToCart();
	};

	const handleProceed = () => {
		if (amount <= 0) return;
		useOrdersStore.getState().setCurrentOrders([
			{
				investmentType: ORDER_TYPE.LUMPSUM,
				fund,
				amount,
			},
		]);
		onProceed();
	};

	return (
		<View style={styles.screen}>
			<VStack space="lg" style={styles.top}>
				<PaymentEntryHeader title="One-time" fund={fund} />

				<View style={styles.spacer} />

				<AmountDisplay amount={amountStr} />
				<AmountQuickAddChips values={PRESET_ADDS} onAdd={handleAddDelta} />

				<HStack space="xs" className="items-center justify-center" style={styles.navRow}>
					<Text style={styles.navText}>Expected NAV date: {navLabel}</Text>
					<Info size={12} color="#94a3b8" />
				</HStack>
			</VStack>

			<View style={styles.bottom}>
				<NumPad onKey={handleKey} />
				<PaymentEntryFooter
					onAddToCart={handleAddToCart}
					onProceed={handleProceed}
					proceedLabel="Invest"
					disabled={amount <= 0}
				/>
			</View>

			<CartModeConflictDrawer
				reason={conflict}
				onCancel={() => setConflict(null)}
				onClearAndRetry={handleClearAndRetry}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: '#ffffff',
	},
	top: {
		paddingHorizontal: 16,
		paddingTop: 12,
	},
	spacer: {
		height: 24,
	},
	navRow: {
		marginTop: 16,
	},
	navText: {
		fontSize: 12,
		color: '#94a3b8',
	},
	bottom: {
		marginTop: 'auto',
		paddingHorizontal: 12,
		paddingBottom: 16,
	},
});
