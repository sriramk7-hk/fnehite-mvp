import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Calendar, ChevronDown } from 'lucide-react-native';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';

type Props = {
	day: number;
	onPress: () => void;
};

function ordinal(n: number) {
	if (!n) return '';
	const s = ['th', 'st', 'nd', 'rd'];
	const v = n % 100;
	return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`;
}

export function SipDayPill({ day, onPress }: Props) {
	return (
		<Pressable onPress={onPress} style={styles.pill} hitSlop={4}>
			<HStack space="sm" className="items-center">
				<Calendar size={14} color="#0f172a" />
				<Text style={styles.text}>Monthly on {ordinal(day)}</Text>
				<ChevronDown size={16} color="#0f172a" />
			</HStack>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	pill: {
		alignSelf: 'center',
		backgroundColor: '#ffffff',
		borderWidth: 1,
		borderColor: '#e2e8f0',
		borderRadius: 999,
		paddingHorizontal: 14,
		paddingVertical: 8,
	},
	text: {
		fontSize: 13,
		fontWeight: '700',
		color: '#0f172a',
	},
});
