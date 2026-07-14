import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Info } from 'lucide-react-native';
import {
	Actionsheet,
	ActionsheetBackdrop,
	ActionsheetContent,
	ActionsheetDragIndicator,
	ActionsheetDragIndicatorWrapper,
} from '@/components/ui/actionsheet';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { THEME_COLORS } from '@/constants/theme';

type Props = {
	isOpen: boolean;
	selectedDay: number;
	onClose: () => void;
	onConfirm: (day: number) => void;
};

const DAYS = Array.from({ length: 30 }, (_, i) => i + 1);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function ordinal(n: number) {
	const s = ['th', 'st', 'nd', 'rd'];
	const v = n % 100;
	return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`;
}

function nextInstalmentLabel(day: number) {
	const today = new Date();
	const target = new Date(today.getFullYear(), today.getMonth(), day);
	if (target.getTime() <= today.getTime()) {
		target.setMonth(target.getMonth() + 1);
	}
	return `${ordinal(day)} ${MONTHS[target.getMonth()]}`;
}

export function SipDayPickerSheet({ isOpen, selectedDay, onClose, onConfirm }: Props) {
	const [draft, setDraft] = useState(selectedDay);

	useEffect(() => {
		if (isOpen) setDraft(selectedDay);
	}, [isOpen, selectedDay]);

	return (
		<Actionsheet isOpen={isOpen} onClose={onClose}>
			<ActionsheetBackdrop />
			<ActionsheetContent className="pb-6 px-4 bg-white rounded-t-3xl">
				<ActionsheetDragIndicatorWrapper>
					<ActionsheetDragIndicator />
				</ActionsheetDragIndicatorWrapper>

				<Text style={styles.title}>Choose SIP instalment date</Text>

				<View style={styles.grid}>
					{DAYS.map((d) => {
						const isSelected = d === draft;
						return (
							<Pressable key={d} onPress={() => setDraft(d)} style={styles.cell}>
								<View style={[styles.dayCircle, isSelected && styles.dayCircleActive]}>
									<Text style={[styles.dayText, isSelected && styles.dayTextActive]}>
										{d}
									</Text>
								</View>
							</Pressable>
						);
					})}
				</View>

				<HStack space="xs" className="items-center justify-center" style={styles.footer}>
					<Text style={styles.footerText}>
						Next SIP instalment on {nextInstalmentLabel(draft)}
					</Text>
					<Info size={12} color="#94a3b8" />
				</HStack>

				<Button
					onPress={() => onConfirm(draft)}
					style={styles.updateBtn}
				>
					<ButtonText style={styles.updateBtnText}>Update</ButtonText>
				</Button>
			</ActionsheetContent>
		</Actionsheet>
	);
}

const styles = StyleSheet.create({
	title: {
		fontSize: 16,
		fontWeight: '800',
		color: '#0f172a',
		alignSelf: 'center',
		marginTop: 8,
		marginBottom: 16,
	},
	grid: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		width: '100%',
	},
	cell: {
		width: `${100 / 7}%`,
		paddingVertical: 6,
		alignItems: 'center',
	},
	dayCircle: {
		width: 36,
		height: 36,
		borderRadius: 18,
		alignItems: 'center',
		justifyContent: 'center',
	},
	dayCircleActive: {
		backgroundColor: THEME_COLORS[500],
	},
	dayText: {
		fontSize: 14,
		color: '#0f172a',
		fontWeight: '500',
	},
	dayTextActive: {
		color: '#ffffff',
		fontWeight: '700',
	},
	footer: {
		marginTop: 20,
		marginBottom: 12,
	},
	footerText: {
		fontSize: 13,
		color: '#64748b',
	},
	updateBtn: {
		height: 52,
		borderRadius: 12,
		backgroundColor: THEME_COLORS[500],
	},
	updateBtnText: {
		color: '#ffffff',
		fontWeight: '700',
	},
});
