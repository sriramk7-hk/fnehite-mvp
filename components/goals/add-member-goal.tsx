

import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput } from 'react-native';
import { Surface } from '@/components/ui/surface';
import { Slider, SliderTrack, SliderFilledTrack, SliderThumb } from '@/components/ui/slider';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';

const GOAL_CATEGORIES = [
	{ key: 'education', label: 'Education', icon: '🎓' },
	{ key: 'custom1', label: 'Vehicle', icon: '🚗' },
	{ key: 'gadgets', label: 'Gadgets', icon: '🎮' },
	{ key: 'custom2', label: 'Custom', icon: '⭐' },
];

const PERIOD_OPTIONS = [
	{ key: 'weekly', label: 'Weekly', max: 4, unit: 'Weeks' },
	{ key: 'monthly', label: 'Monthly', max: 24, unit: 'Months' },
	{ key: 'quarterly', label: 'Quarterly', max: 4, unit: 'Quarters' },
	{ key: 'yearly', label: 'Yearly', max: 5, unit: 'Years' },
];

const INVESTMENT_TYPES = [
	{ key: 'sip', label: 'SIP Investment' },
	{ key: 'mf', label: 'Mutual Fund' },
];

const RISK_OPTIONS = [
	{ key: 'growth', label: 'Growth' },
	{ key: 'balanced', label: 'Balanced' },
	{ key: 'conservative', label: 'Conservative' },
];

export function AddMemberGoal() {
	const [step, setStep] = useState(1);
	const [category, setCategory] = useState('education');
	const [goalName, setGoalName] = useState('');
	const [periodType, setPeriodType] = useState('yearly');
	const [periodValue, setPeriodValue] = useState(2);
	const [investmentType, setInvestmentType] = useState('sip');
	const [risk, setRisk] = useState('growth');

	const periodOption = PERIOD_OPTIONS.find(p => p.key === periodType);
	const periodMax = periodOption ? periodOption.max : 5;
	const periodUnit = periodOption ? periodOption.unit : 'Years';

	// Step 1: Select goal category, name, period
	const Step1 = () => (
		<Surface style={styles.card}>
			<VStack space="sm">
				<Text style={styles.stepLabel}>STEP 1/3</Text>
				<Text style={styles.title}>Let's Build a Dream!</Text>
			</VStack>
			<VStack space="xl" className="pt-2">
				<Text style={styles.subtitle}>What are you saving for?</Text>
				<View style={styles.categoryGrid}>
					{GOAL_CATEGORIES.map(cat => (
						<Pressable
							key={cat.key}
							style={[styles.categoryBtn, category === cat.key && styles.categoryBtnActive]}
							onPress={() => setCategory(cat.key)}
						>
							<Text style={styles.categoryIcon}>{cat.icon}</Text>
							<Text style={styles.categoryLabel}>{cat.label}</Text>
						</Pressable>
					))}
				</View>
			</VStack>
			<VStack space="xl">
				<TextInput
					style={styles.input}
					placeholder="Goal Name"
					value={goalName}
					onChangeText={setGoalName}
				/>
				<Text style={styles.sectionLabel}>When to neal?</Text>
				<VStack space="lg">
					<View style={styles.segmentedMenu}>
						{PERIOD_OPTIONS.map(opt => (
							<Pressable
								key={opt.key}
								style={[styles.segmentedBtn, periodType === opt.key && styles.segmentedBtnActive]}
								onPress={() => {
									setPeriodType(opt.key);
									setPeriodValue(1);
								}}
							>
								<Text style={[styles.segmentedBtnText, periodType === opt.key && styles.segmentedBtnTextActive]}>{opt.label}</Text>
							</Pressable>
						))}
					</View>
					<View style={styles.sliderRow}>
						<Text style={styles.sliderLabel}>{periodValue} {periodUnit}</Text>
						<View style={{ flex: 1, marginHorizontal: 12 }}>
							<Slider
						        minValue={1}
								maxValue={periodMax}
								step={1}
								value={periodValue}
								onChange={setPeriodValue}
								size="md"
						      >
						        <SliderTrack>
						          <SliderFilledTrack />
						        </SliderTrack>
						        <SliderThumb />
						    </Slider>
						</View>
						<Text style={styles.sliderLabel}>{periodMax} {periodUnit}</Text>
					</View>
				</VStack>
				<Pressable style={styles.nextBtn} onPress={() => setStep(2)}>
					<Text style={styles.nextBtnText}>Next</Text>
				</Pressable>
			</VStack>
		</Surface>
	);

	// Step 2: Investment type, risk, recommendation
	const Step2 = () => (
		<Surface style={styles.card}>
			<VStack space="md">
				<Text style={styles.stepLabel}>STEP 2/3</Text>
				<Text style={styles.title}>Choose Investment Type</Text>
			</VStack>
			<VStack className="pt-4" space="md">
				<View style={styles.segmentedMenu}>
					{INVESTMENT_TYPES.map(opt => (
						<Pressable
							key={opt.key}
							style={[styles.segmentedBtn, investmentType === opt.key && styles.segmentedBtnActive]}
							onPress={() => setInvestmentType(opt.key)}
						>
							<Text style={[styles.segmentedBtnText, investmentType === opt.key && styles.segmentedBtnTextActive]}>{opt.label}</Text>
						</Pressable>
					))}
				</View>
				<View style={styles.recommendBox}>
					<Text style={styles.recommendLabel}>Recommended Monthly SIP: <Text style={styles.recommendValue}>$85</Text></Text>
					<Text style={styles.recommendSub}>Based on 11%/yr cumulative 6Y+ annual return.</Text>
				</View>
			</VStack>
			<VStack space="md">
				<Text style={styles.sectionLabel}>Risk Tolerance</Text>
				<VStack space="lg">
					<View style={styles.segmentedMenu}>
						{RISK_OPTIONS.map(opt => (
							<Pressable
								key={opt.key}
								style={[styles.segmentedBtn, risk === opt.key && styles.segmentedBtnActive]}
								onPress={() => setRisk(opt.key)}
							>
								<Text style={[styles.segmentedBtnText, risk === opt.key && styles.segmentedBtnTextActive]}>{opt.label}</Text>
							</Pressable>
						))}
					</View>
					<HStack className="flex-1 justify-between" space="sm">
						<Pressable className="w-24" style={styles.backBtn} onPress={() => setStep(1)}>
							<Text style={styles.backBtnText}>Back</Text>
						</Pressable>
						<Pressable className="w-24" style={styles.nextBtn} onPress={() => setStep(3)}>
							<Text style={styles.nextBtnText}>Next</Text>
						</Pressable>
					</HStack>
				</VStack>
			</VStack>
		</Surface>
	);

	// Step 3: Confirmation (placeholder)
	const Step3 = () => (
		<Surface style={styles.card}>
			<VStack space="md">
				<Text style={styles.stepLabel}>STEP 3/3</Text>
				<Text style={styles.title}>Review & Create Goal</Text>
				{/* ...summary and create button... */}
				<Pressable style={styles.nextBtn}>
					<Text style={styles.nextBtnText}>Create Goal</Text>
				</Pressable>
			</VStack>
		</Surface>
	);

	return (
		<View style={{ flex: 1, justifyContent: 'center' }}>
			{step === 1 && <Step1 />}
			{step === 2 && <Step2 />}
			{step === 3 && <Step3 />}
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		borderRadius: 18,
		padding: 18,
		backgroundColor: '#fff',
	},
	stepLabel: {
		fontSize: 13,
		color: '#666',
		fontWeight: '600',
	},
	title: {
		fontSize: 20,
		fontWeight: 'bold',
		color: '#222',
	},
	subtitle: {
		fontSize: 14,
		color: '#666',
	},
	categoryGrid: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		justifyContent: 'space-between',
	},
	categoryBtn: {
		width: '47%',
		aspectRatio: 1.2,
		backgroundColor: '#f1f5f9',
		borderRadius: 16,
		alignItems: 'center',
		justifyContent: 'center',
		marginBottom: 10,
		borderWidth: 2,
		borderColor: 'transparent',
	},
	categoryBtnActive: {
		borderColor: '#2563eb',
		backgroundColor: '#e0e7ff',
	},
	categoryIcon: {
		fontSize: 32,
		marginBottom: 6,
	},
	categoryLabel: {
		fontSize: 15,
		fontWeight: '600',
		color: '#222',
	},
	input: {
		borderWidth: 1,
		borderColor: '#e5e7eb',
		borderRadius: 10,
		padding: 10,
		fontSize: 15,
		backgroundColor: '#f8fafc',
	},
	sectionLabel: {
		fontSize: 14,
		color: '#222',
		fontWeight: '600',
	},
	segmentedMenu: {
		flexDirection: 'row',
		backgroundColor: '#f1f5f9',
		borderRadius: 16,
		justifyContent: 'space-between',
	},
	segmentedBtn: {
		flex: 1,
		paddingVertical: 8,
		borderRadius: 12,
		alignItems: 'center',
		backgroundColor: 'transparent',
	},
	segmentedBtnActive: {
		backgroundColor: '#1e293b',
	},
	segmentedBtnText: {
		color: '#64748b',
		fontSize: 15,
		fontWeight: '500',
	},
	segmentedBtnTextActive: {
		color: '#fff',
		fontWeight: 'bold',
	},
	sliderRow: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	sliderLabel: {
		fontSize: 14,
		color: '#222',
		minWidth: 60,
		textAlign: 'center',
	},
	nextBtn: {
		backgroundColor: '#2563eb',
		borderRadius: 24,
		paddingVertical: 12,
		alignItems: 'center',
	},
	nextBtnText: {
		color: '#fff',
		fontSize: 17,
		fontWeight: 'bold',
	},
	recommendBox: {
		backgroundColor: '#f1f5f9',
		borderRadius: 14,
		padding: 12,
		marginVertical: 10,
	},
	recommendLabel: {
		fontSize: 15,
		color: '#222',
		fontWeight: '600',
	},
	recommendValue: {
		color: '#2563eb',
		fontWeight: 'bold',
		fontSize: 16,
	},
	recommendSub: {
		fontSize: 12,
		color: '#64748b',
		marginTop: 2,
	},
	backBtn: {
		backgroundColor: '#e5e7eb',
		borderRadius: 24,
		paddingVertical: 12,
		paddingHorizontal: 24,
		alignItems: 'center',
	},
	backBtnText: {
		color: '#222',
		fontSize: 16,
		fontWeight: 'bold',
	},
});
