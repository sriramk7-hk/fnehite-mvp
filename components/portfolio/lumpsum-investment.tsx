import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Info } from 'lucide-react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { useFundStore, useOrdersStore, useMembersStore } from '@/stores';
import { NumPad } from '@/components/ui/numpad';
import { ORDER_TYPE } from '@/constants/fund';
import { INVESTMENT_OPTIONS } from '@/constants/menu';
import { useCartStore } from '@/stores/cart-store';
import { CART_MODE, CART_ITEM_TYPE, CART_COPY, type CartAddErrorType } from '@/constants/cart';
import CartModeConflictDrawer from '@/components/cart/cart-mode-conflict-drawer';
import { useMessage } from '@/context/MessageContext';
import { PaymentEntryHeader } from '@/components/payments/payment-entry-header';
import { AmountDisplay } from '@/components/payments/amount-display';
import { AmountQuickAddChips } from '@/components/payments/amount-quick-add-chips';
import { PaymentEntryFooter } from '@/components/payments/payment-entry-footer';
import { LinkToGoalModal } from '@/components/goals/link-to-goal-modal';
import { PreselectedGoalBanner } from '@/components/goals/preselected-goal-banner';
import InvestmentCalculator from '@/components/portfolio/investment-calculator';
import { useAmountInput } from '@/hooks/use-amount-input';
import { useInvestmentAmountValidation } from '@/hooks/use-investment-amount-validation';
import { usePreselectedGoal } from '@/hooks/use-preselected-goal';
import {
	Actionsheet,
	ActionsheetBackdrop,
	ActionsheetContent,
	ActionsheetDragIndicator,
	ActionsheetDragIndicatorWrapper,
} from '@/components/ui/actionsheet';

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
	const { amountStr, amount, handleKey, handleAddDelta, reset } = useAmountInput('');
	const [conflict, setConflict] = useState<CartAddErrorType | null>(null);
	const [selectedGoal, setSelectedGoal] = useState<any>(null);
	const [showLinkModal, setShowLinkModal] = useState(false);
	const [showCalculator, setShowCalculator] = useState(false);
	const { showMessage } = useMessage();
	const addToCart = useCartStore((s) => s.addItem);
	const clearCart = useCartStore((s) => s.clear);
	const currentMember = useMembersStore((s) => s.currentMember);

	const fund = useFundStore((s) => s.currentFund);
	const validation = useInvestmentAmountValidation(amountStr, ORDER_TYPE.LUMPSUM);
	const canAct = validation.isValid && !!currentMember?.id && !!fund?.isin;
	const { preselectedGoalId } = usePreselectedGoal();

	const navLabel = useMemo(() => formatDayMonth(nextBusinessDay(new Date())), []);

	const handleAddToCart = () => {
		if (!canAct || !currentMember?.id || !fund?.isin) return;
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
			reset();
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
				investmentType: ORDER_TYPE.LUMPSUM,
				fund,
				amount,
				linkedGoal: selectedGoal ?? null,
			},
		]);
		onProceed();
	};

	return (
		<View style={styles.screen}>
			<VStack space="lg" style={styles.top}>
				<PaymentEntryHeader title="One-time" fund={fund} />

				<PreselectedGoalBanner />

				<View style={styles.spacer} />

				<AmountDisplay amount={amountStr} error={validation.error} hint={validation.hint} />
				<AmountQuickAddChips values={PRESET_ADDS} onAdd={handleAddDelta} />

				<HStack space="xs" className="items-center justify-center" style={styles.navRow}>
					<Text style={styles.navText}>Expected NAV date: {navLabel}</Text>
					<Info size={12} color="#94a3b8" />
				</HStack>

				<HStack space="sm" style={styles.optionsRow}>
					{!preselectedGoalId && (
						<Pressable
							onPress={() => setShowLinkModal(true)}
							style={[styles.optionPill, selectedGoal && styles.optionPillActive]}
						>
							<MaterialCommunityIcons
								name={selectedGoal ? 'link-variant' : 'link-variant-plus'}
								size={14}
								color="#2563eb"
							/>
							<Text style={styles.optionPillText} numberOfLines={1}>
								{selectedGoal ? selectedGoal.goalName : 'Link to Goal'}
							</Text>
						</Pressable>
					)}

					<Pressable
						onPress={() => setShowCalculator(true)}
						style={styles.optionPill}
					>
						<MaterialCommunityIcons name="calculator-variant" size={14} color="#2563eb" />
						<Text style={styles.optionPillText}>Analyse & plan</Text>
					</Pressable>
				</HStack>
			</VStack>

			<View style={styles.bottom}>
				<NumPad onKey={handleKey} />
				<PaymentEntryFooter
					onAddToCart={handleAddToCart}
					onProceed={handleProceed}
					proceedLabel="Invest"
					disabled={!canAct}
				/>
			</View>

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

			<Actionsheet isOpen={showCalculator} onClose={() => setShowCalculator(false)}>
				<ActionsheetBackdrop />
				<ActionsheetContent scrollable={false} className="pb-6 px-4 bg-white rounded-t-3xl">
					<ActionsheetDragIndicatorWrapper>
						<ActionsheetDragIndicator />
					</ActionsheetDragIndicatorWrapper>
					<Text style={styles.sheetTitle}>Analyse & plan</Text>
					<ScrollView style={styles.sheetScroll} showsVerticalScrollIndicator={false}>
						<InvestmentCalculator
							initialMode={INVESTMENT_OPTIONS.LUMPSUM}
							onInvestmentTypeChange={() => {}}
						/>
					</ScrollView>
				</ActionsheetContent>
			</Actionsheet>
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
	optionsRow: {
		marginTop: 12,
		justifyContent: 'center',
	},
	optionPill: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 6,
		paddingHorizontal: 12,
		paddingVertical: 8,
		borderRadius: 999,
		borderWidth: 1,
		borderColor: '#dbeafe',
		backgroundColor: '#eff6ff',
		maxWidth: '48%',
	},
	optionPillActive: {
		borderColor: '#93c5fd',
		backgroundColor: '#dbeafe',
	},
	optionPillText: {
		fontSize: 12,
		fontWeight: '600',
		color: '#1d4ed8',
	},
	bottom: {
		marginTop: 'auto',
		paddingHorizontal: 12,
		paddingBottom: 16,
	},
	sheetTitle: {
		fontSize: 16,
		fontWeight: '800',
		color: '#0f172a',
		alignSelf: 'center',
		marginTop: 8,
		marginBottom: 8,
	},
	sheetScroll: {
		width: '100%',
		flexShrink: 1,
		minHeight: 0,
	},
});
