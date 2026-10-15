import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Check, X } from 'lucide-react-native';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { ACCENT_COLORS } from '@/constants/theme';

import { PAYMENT_STEP_STATUS, type PaymentStepId, type PaymentStepStatus } from '@/enums/payment';

export type LumpsumStepStatus = PaymentStepStatus;

export type LumpsumStep = {
	id: PaymentStepId;
	title: string;
	subtitle: string;
	status: LumpsumStepStatus;
};

type Props = { steps: LumpsumStep[]; title?: string; subtitle?: string };

export function LumpsumProcessingSteps({ steps, title = 'Processing your investment', subtitle = 'Your progress is saved. You can check your order at any time.' }: Props) {
	return (
		<View style={styles.container}>
			<VStack space="md">
				<Text style={styles.heading}>{title}</Text>
				<Text style={styles.subheading}>{subtitle}</Text>
			</VStack>

			<VStack space="lg" style={styles.stepsList}>
				{steps.map((step, idx) => (
					<HStack key={step.id} space="md" style={styles.stepRow}>
						<StepIndicator status={step.status} isLast={idx === steps.length - 1} />
						<VStack style={styles.stepText}>
							<Text
								style={[
									styles.stepTitle,
									step.status === PAYMENT_STEP_STATUS.PENDING && styles.stepTitlePending,
								]}
							>
								{step.title}
							</Text>
							<Text style={styles.stepSubtitle}>{step.subtitle}</Text>
						</VStack>
					</HStack>
				))}
			</VStack>
		</View>
	);
}

function StepIndicator({ status, isLast }: { status: LumpsumStepStatus; isLast: boolean }) {
	return (
		<View style={styles.indicatorColumn}>
			<View
				style={[
					styles.circle,
					status === PAYMENT_STEP_STATUS.DONE && styles.circleDone,
					status === PAYMENT_STEP_STATUS.ACTIVE && styles.circleActive,
					status === PAYMENT_STEP_STATUS.FAILED && styles.circleFailed,
				]}
			>
				{status === PAYMENT_STEP_STATUS.FAILED ? (
					<X size={16} color="#ffffff" strokeWidth={3} accessibilityLabel="Needs attention" />
				) : status === PAYMENT_STEP_STATUS.DONE ? (
					<Check size={16} color="#ffffff" strokeWidth={3} />
				) : status === PAYMENT_STEP_STATUS.ACTIVE ? (
					<ActivityIndicator size="small" color="#ffffff" />
				) : (
					<View style={styles.dotPending} />
				)}
			</View>
			{!isLast && <View style={[styles.connector, status === PAYMENT_STEP_STATUS.DONE && styles.connectorDone]} />}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		padding: 24,
	},
	heading: {
		fontSize: 20,
		fontWeight: '700',
		color: '#0f172a',
	},
	subheading: {
		fontSize: 13,
		color: '#64748b',
	},
	stepsList: {
		marginTop: 32,
	},
	stepRow: {
		alignItems: 'flex-start',
	},
	indicatorColumn: {
		alignItems: 'center',
		width: 32,
	},
	circle: {
		width: 28,
		height: 28,
		borderRadius: 14,
		backgroundColor: '#e2e8f0',
		alignItems: 'center',
		justifyContent: 'center',
	},
	circleActive: {
		backgroundColor: ACCENT_COLORS.finhite_green,
	},
	circleFailed: {
		backgroundColor: '#dc2626',
	},
	circleDone: {
		backgroundColor: ACCENT_COLORS.finhite_green,
	},
	dotPending: {
		width: 8,
		height: 8,
		borderRadius: 4,
		backgroundColor: '#94a3b8',
	},
	connector: {
		width: 2,
		flexGrow: 1,
		minHeight: 32,
		backgroundColor: '#e2e8f0',
		marginTop: 4,
	},
	connectorDone: {
		backgroundColor: ACCENT_COLORS.finhite_green,
	},
	stepText: {
		flex: 1,
		paddingTop: 2,
	},
	stepTitle: {
		fontSize: 15,
		fontWeight: '600',
		color: '#0f172a',
	},
	stepTitlePending: {
		color: '#94a3b8',
		fontWeight: '500',
	},
	stepSubtitle: {
		fontSize: 12,
		color: '#64748b',
		marginTop: 2,
	},
});

export default LumpsumProcessingSteps;
