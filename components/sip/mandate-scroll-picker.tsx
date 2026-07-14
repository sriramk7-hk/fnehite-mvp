import React from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { THEME_COLORS } from '@/constants/theme';
import constants from '@/constants/constants';
import { formatWithCommas } from '@/utils/util';

type Mandate = {
	id: string;
	mandateName?: string;
	bankAccountName?: string;
	bankAccountNumber?: string;
	maxAmount?: number;
	amountMax?: number;
};

type Props = {
	mandates: Mandate[];
	selectedMandateId?: string | null;
	onSelect: (id: string) => void;
	onAddNew: () => void;
};

const TILE_COLORS = [
	{ bg: '#fef3c7', fg: '#d97706' },
	{ bg: '#dbeafe', fg: '#2563eb' },
	{ bg: '#dcfce7', fg: '#16a34a' },
	{ bg: '#fce7f3', fg: '#db2777' },
	{ bg: '#ede9fe', fg: '#7c3aed' },
];

function hashName(name: string) {
	let h = 0;
	for (let i = 0; i < name.length; i++) h = (h << 5) - h + name.charCodeAt(i);
	return Math.abs(h);
}

function initials(name?: string) {
	if (!name) return '?';
	const parts = name.trim().split(/\s+/);
	return ((parts[0]?.[0] || '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

export function MandateScrollPicker({ mandates, selectedMandateId, onSelect, onAddNew }: Props) {
	return (
		<View style={styles.wrap}>
			<HStack className="items-center justify-between" style={styles.headerRow}>
				<Text style={styles.headerLabel}>PAY VIA AUTOPAY (MANDATE)</Text>
				<Pressable onPress={onAddNew} hitSlop={6}>
					<Text style={styles.addLink}>+ New AutoPay</Text>
				</Pressable>
			</HStack>

			<FlatList
				data={mandates}
				keyExtractor={(m) => String(m.id)}
				horizontal
				showsHorizontalScrollIndicator={false}
				contentContainerStyle={styles.listContent}
				renderItem={({ item }) => {
					const selected = item.id === selectedMandateId;
					const color = TILE_COLORS[hashName(item.bankAccountName || item.mandateName || 'x') % TILE_COLORS.length];
					const cap = item.maxAmount ?? item.amountMax;
					return (
						<Pressable
							onPress={() => onSelect(item.id)}
							style={[styles.card, selected && styles.cardSelected]}
						>
							<HStack space="sm" className="items-center">
								<View style={[styles.avatar, { backgroundColor: color.bg }]}>
									<Text style={[styles.avatarText, { color: color.fg }]}>
										{initials(item.bankAccountName || item.mandateName)}
									</Text>
								</View>
								<VStack className="flex-1">
									<Text style={styles.cardTitle} numberOfLines={1}>
										{(item.mandateName || 'SIP').toUpperCase()} · {(item.bankAccountName || '').toUpperCase()}
									</Text>
									{cap ? (
										<Text style={styles.cardSub} numberOfLines={1}>
											Up to {constants.CURRENCY_SYMBOL}{formatWithCommas(Number(cap))}/month
										</Text>
									) : null}
								</VStack>
								<View style={[styles.radioOuter, selected && styles.radioOuterActive]}>
									{selected ? <View style={styles.radioInner} /> : null}
								</View>
							</HStack>
						</Pressable>
					);
				}}
				ListEmptyComponent={
					<Pressable onPress={onAddNew} style={styles.emptyCard}>
						<Text style={styles.emptyText}>Tap &ldquo;+ New AutoPay&rdquo; to add one.</Text>
					</Pressable>
				}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	wrap: {
		width: '100%',
	},
	headerRow: {
		paddingHorizontal: 4,
		marginBottom: 8,
	},
	headerLabel: {
		fontSize: 11,
		color: '#94a3b8',
		fontWeight: '700',
		letterSpacing: 1,
	},
	addLink: {
		fontSize: 12,
		color: THEME_COLORS[500],
		fontWeight: '700',
	},
	listContent: {
		paddingHorizontal: 4,
		gap: 10,
	} as any,
	card: {
		width: 260,
		backgroundColor: '#f8fafc',
		borderWidth: 1.5,
		borderColor: '#e2e8f0',
		borderRadius: 12,
		paddingHorizontal: 12,
		paddingVertical: 12,
	},
	cardSelected: {
		backgroundColor: '#f0fdff',
		borderColor: THEME_COLORS[500],
	},
	avatar: {
		width: 36,
		height: 36,
		borderRadius: 18,
		alignItems: 'center',
		justifyContent: 'center',
	},
	avatarText: {
		fontSize: 12,
		fontWeight: '700',
	},
	cardTitle: {
		fontSize: 13,
		color: '#0f172a',
		fontWeight: '800',
	},
	cardSub: {
		fontSize: 11,
		color: '#64748b',
		marginTop: 2,
	},
	radioOuter: {
		width: 20,
		height: 20,
		borderRadius: 10,
		borderWidth: 2,
		borderColor: '#cbd5e1',
		alignItems: 'center',
		justifyContent: 'center',
	},
	radioOuterActive: {
		borderColor: THEME_COLORS[500],
	},
	radioInner: {
		width: 10,
		height: 10,
		borderRadius: 5,
		backgroundColor: THEME_COLORS[500],
	},
	emptyCard: {
		width: 260,
		height: 62,
		borderWidth: 1.5,
		borderColor: '#e2e8f0',
		borderStyle: 'dashed',
		borderRadius: 12,
		alignItems: 'center',
		justifyContent: 'center',
	},
	emptyText: {
		fontSize: 12,
		color: '#64748b',
	},
});
