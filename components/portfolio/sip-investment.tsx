import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { VStack } from '@/components/ui/vstack';
import { useFundStore, useOrdersStore, useMembersStore } from '@/stores';
import { NumPad } from '@/components/ui/numpad';
import { ORDER_TYPE, SIP_FREQUENCY } from '@/constants/fund';
import { useCartStore } from '@/stores/cart-store';
import { CART_MODE, CART_ITEM_TYPE, CART_COPY, type CartAddErrorType } from '@/constants/cart';
import CartModeConflictDrawer from '@/components/cart/cart-mode-conflict-drawer';
import { useMessage } from '@/context/MessageContext';
import { PaymentEntryHeader } from '@/components/payments/payment-entry-header';
import { AmountDisplay } from '@/components/payments/amount-display';
import { AmountQuickAddChips } from '@/components/payments/amount-quick-add-chips';
import { PaymentEntryFooter } from '@/components/payments/payment-entry-footer';
import { SipDayPill } from '@/components/sip/sip-day-pill';
import { SipDayPickerSheet } from '@/components/sip/sip-day-picker-sheet';
import { MandateScrollPicker } from '@/components/sip/mandate-scroll-picker';

const PRESET_ADDS = [1000, 2000, 5000];
const DEFAULT_SIP_DAY = 3;
const PERPETUAL_INSTALLMENTS = 999;

export default function SIPInvestment({ onProceed }: { onProceed: () => void }) {
	const router = useRouter();
	const { showMessage } = useMessage();
	const addToCart = useCartStore((s) => s.addItem);
	const clearCart = useCartStore((s) => s.clear);

	const fund = useFundStore((s) => s.currentFund);
	const member = useMembersStore((s) => s.currentMember);

	const [amountStr, setAmountStr] = useState('');
	const [sipDay, setSipDay] = useState(DEFAULT_SIP_DAY);
	const [mandateId, setMandateId] = useState<string | null>(null);
	const [sheetOpen, setSheetOpen] = useState(false);
	const [conflict, setConflict] = useState<CartAddErrorType | null>(null);

	const amount = parseFloat(amountStr) || 0;

	const selectedMandate = useMemo(
		() => (member?.mandates || []).find((m: any) => m.id === mandateId) || null,
		[member, mandateId]
	);

	const canAct = amount > 0 && !!mandateId;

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

	const buildSchemeSnapshot = () => ({
		mandateId: selectedMandate?.id,
		mandateName: (selectedMandate as any)?.mandateName,
		bankAccountName: (selectedMandate as any)?.bankAccountName,
		bankAccountNumber: (selectedMandate as any)?.bankAccountNumber,
		frequency: SIP_FREQUENCY.MONTHLY,
		frequencyText: 'Monthly',
		numberOfInstallments: PERPETUAL_INSTALLMENTS,
		sipDay,
	});

	const handleAddToCart = () => {
		if (!member?.id || !canAct) return;
		const result = addToCart(
			{
				itemId: '',
				mode: CART_MODE.SIP,
				type: CART_ITEM_TYPE.FUND,
				displayName: fund?.name || 'Fund',
				amcLogo: fund?.amcLogo,
				isin: fund.isin,
				amount,
				mandateId: String(mandateId),
				mandateName: (selectedMandate as any)?.mandateName,
				frequency: SIP_FREQUENCY.MONTHLY,
				totalInstallments: PERPETUAL_INSTALLMENTS,
			},
			String(member.id)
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
		if (!canAct) return;
		useOrdersStore.getState().setCurrentOrders([
			{
				investmentType: ORDER_TYPE.SIP,
				fund,
				selectedSIPScheme: buildSchemeSnapshot(),
				amount,
				installments: PERPETUAL_INSTALLMENTS,
			},
		]);
		onProceed();
	};

	return (
		<View style={styles.screen}>
			<VStack space="lg" style={styles.top}>
				<PaymentEntryHeader title="SIP" fund={fund} />

				<View style={styles.spacer} />

				<AmountDisplay amount={amountStr} />
				<AmountQuickAddChips values={PRESET_ADDS} onAdd={handleAddDelta} />

				<SipDayPill day={sipDay} onPress={() => setSheetOpen(true)} />
			</VStack>

			<View style={styles.bottom}>
				<View style={styles.mandateBlock}>
					<MandateScrollPicker
						mandates={(member?.mandates || []) as any}
						selectedMandateId={mandateId}
						onSelect={setMandateId}
						onAddNew={() => router.push('/(bank-accounts)')}
					/>
				</View>

				<NumPad onKey={handleKey} />

				<PaymentEntryFooter
					onAddToCart={handleAddToCart}
					onProceed={handleProceed}
					proceedLabel="Start SIP"
					disabled={!canAct}
				/>
			</View>

			<SipDayPickerSheet
				isOpen={sheetOpen}
				selectedDay={sipDay}
				onClose={() => setSheetOpen(false)}
				onConfirm={(d) => {
					setSipDay(d);
					setSheetOpen(false);
				}}
			/>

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
		height: 16,
	},
	bottom: {
		marginTop: 'auto',
		paddingHorizontal: 12,
		paddingBottom: 16,
	},
	mandateBlock: {
		paddingHorizontal: 4,
		paddingBottom: 10,
	},
});
