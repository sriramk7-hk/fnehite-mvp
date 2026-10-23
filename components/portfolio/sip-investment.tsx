import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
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
import { LinkToGoalModal } from '@/components/goals/link-to-goal-modal';
import { PreselectedGoalBanner } from '@/components/goals/preselected-goal-banner';
import { usePreselectedGoal } from '@/hooks/use-preselected-goal';
import { useGuardianOfCurrentMember } from '@/hooks/useGuardianOfCurrentMember';
import { useInvestmentAmountValidation } from '@/hooks/use-investment-amount-validation';

const PRESET_ADDS = [1000, 2000, 5000];
const PERPETUAL_INSTALLMENTS = 999;

export default function SIPInvestment({ onProceed }: { onProceed: () => void }) {
	const router = useRouter();
	const { showMessage } = useMessage();
	const addToCart = useCartStore((s) => s.addItem);
	const clearCart = useCartStore((s) => s.clear);

	const fund = useFundStore((s) => s.currentFund);
	const member = useMembersStore((s) => s.currentMember);
	const guardian = useGuardianOfCurrentMember();
	const isRecordOnly = !!member?.recordOnly;
	const mandateSource = isRecordOnly ? guardian : member;
	const availableMandates = (mandateSource?.mandates || []) as any[];

	const [amountStr, setAmountStr] = useState('');
	const [sipDay, setSipDay] = useState(() => new Date().getDate());
	const [mandateId, setMandateId] = useState<string | null>(null);
	const [sheetOpen, setSheetOpen] = useState(false);
	const [conflict, setConflict] = useState<CartAddErrorType | null>(null);
	const [selectedGoal, setSelectedGoal] = useState<any>(null);
	const [showLinkModal, setShowLinkModal] = useState(false);
	const { preselectedGoalId } = usePreselectedGoal();

	const amount = parseFloat(amountStr) || 0;

	const selectedMandate = useMemo(
		() => availableMandates.find((m: any) => m.id === mandateId) || null,
		[availableMandates, mandateId]
	);

	const validation = useInvestmentAmountValidation(amountStr, ORDER_TYPE.SIP, SIP_FREQUENCY.MONTHLY);
	const canAct = validation.isValid && !!mandateId && !!member?.id && !!fund?.isin;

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
		if (!member?.id || !fund?.isin || !canAct) return;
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
		if (!canAct) return;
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
				linkedGoal: selectedGoal ?? null,
			},
		]);
		onProceed();
	};

	return (
		<View style={styles.screen}>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.scrollContent}
				keyboardShouldPersistTaps="handled"
			>
				<VStack space="md" style={styles.top}>
					<PaymentEntryHeader title="SIP" fund={fund} />

					<PreselectedGoalBanner />

					<AmountDisplay amount={amountStr} error={validation.error} hint={validation.hint} />
					<AmountQuickAddChips values={PRESET_ADDS} onAdd={handleAddDelta} />

					<HStack space="sm" className="items-center justify-center">
						<SipDayPill day={sipDay} onPress={() => setSheetOpen(true)} />
						{!preselectedGoalId && (
							<Pressable
								onPress={() => setShowLinkModal(true)}
								style={[styles.linkPill, selectedGoal && styles.linkPillActive]}
							>
								<MaterialCommunityIcons
									name={selectedGoal ? 'link-variant' : 'link-variant-plus'}
									size={14}
									color="#2563eb"
								/>
								<Text style={styles.linkPillText} numberOfLines={1}>
									{selectedGoal ? selectedGoal.goalName : 'Link to Goal'}
								</Text>
							</Pressable>
						)}
					</HStack>
				</VStack>

				<View style={styles.bottom}>
					<View style={styles.mandateBlock}>
						{isRecordOnly && guardian ? (
							<Text style={styles.mandateSubtitle}>
								Using {guardian.name}{"'s AutoPay"}
							</Text>
						) : null}
						<MandateScrollPicker
							mandates={availableMandates}
							selectedMandateId={mandateId}
							onSelect={setMandateId}
							onAddNew={isRecordOnly ? () => {} : () => router.push('/(bank-accounts)')}
						/>
					</View>

					<NumPad onKey={handleKey} />

				</View>
			</ScrollView>

			<View style={styles.actions}>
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

			{!preselectedGoalId && (
				<LinkToGoalModal
					isOpen={showLinkModal}
					onClose={() => setShowLinkModal(false)}
					onSelect={(goal) => setSelectedGoal(goal)}
					selectedGoalId={selectedGoal?.goalId}
				/>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: '#ffffff',
	},
	scroll: {
		flex: 1,
		minHeight: 0,
	},
	scrollContent: {
		flexGrow: 1,
		paddingBottom: 8,
	},
	top: {
		paddingHorizontal: 16,
		paddingTop: 12,
		paddingBottom: 16,
	},
	bottom: {
		marginTop: 'auto',
		paddingHorizontal: 12,
	},
	actions: {
		flexShrink: 0,
		paddingHorizontal: 12,
		paddingBottom: 12,
		backgroundColor: '#ffffff',
		borderTopWidth: StyleSheet.hairlineWidth,
		borderTopColor: '#e2e8f0',
	},
	mandateBlock: {
		paddingHorizontal: 4,
		paddingBottom: 10,
	},
	mandateSubtitle: {
		fontSize: 11,
		fontWeight: '600',
		color: '#40309B',
		paddingHorizontal: 8,
		paddingBottom: 6,
	},
	linkPill: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 6,
		paddingHorizontal: 12,
		paddingVertical: 8,
		borderRadius: 999,
		borderWidth: 1,
		borderColor: '#dbeafe',
		backgroundColor: '#eff6ff',
		maxWidth: '55%',
	},
	linkPillActive: {
		borderColor: '#93c5fd',
		backgroundColor: '#dbeafe',
	},
	linkPillText: {
		fontSize: 12,
		fontWeight: '600',
		color: '#1d4ed8',
	},
});
