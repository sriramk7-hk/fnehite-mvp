import React from 'react';
import { View, Text, StyleSheet, Pressable, FlatList, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { ListSkeleton } from '@/components/ui/loader-skeleton';
import { NoData } from '@/components/ui/no-data';
import { useTimeline, useGoalTimeline } from '@/hooks/useMemories';
import { useMembersStore } from '@/stores/membersStore';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { goalKeys, fetchGoalById } from '@/api/goals';
import { CircularProgress } from '@/components/ui/CircularProgress';
import constants from '@/constants/constants';
import { Surface } from '@/components/ui/surface';
import { ArrowLeft } from 'lucide-react-native';
import { getR2PublicUrl } from '@/utils/upload';

const getTypeIcon = (type: string) => {
	switch (type) {
		case 'MEMORY': return '📷';
		case 'MILESTONE': return '💰';
		default: return '📌';
	}
};

const formatDate = (dateStr: string) => {
	const date = new Date(dateStr);
	const day = date.getDate();
	const month = date.toLocaleString('default', { month: 'short' });
	const year = date.getFullYear();
	return { day: String(day), month, year: String(year) };
};

interface TimelineItemProps {
	item: any;
	isLast: boolean;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ item, isLast }) => {
	const { day, month, year } = formatDate(item.date);
	const isMemory = item.type === 'MEMORY';
	const hasAttachments = isMemory && item.attachments && item.attachments.length > 0;

	return (
		<HStack style={styles.timelineRow}>
			{/* Date Column */}
			<VStack style={styles.dateColumn}>
				<Text style={styles.dateDay}>{day}</Text>
				<Text style={styles.dateMonth}>{month}</Text>
				<Text style={styles.dateYear}>{year}</Text>
			</VStack>

			{/* Line & Dot */}
			<View style={styles.lineColumn}>
				<View style={[styles.dot, isMemory ? styles.dotMemory : styles.dotMilestone]} />
				{!isLast && <View style={styles.line} />}
			</View>

			{/* Content Card */}
			<VStack style={[styles.card, isMemory ? styles.cardMemory : styles.cardMilestone]} space="sm">
				<HStack style={styles.cardHeader}>
					<Text style={styles.cardIcon}>{getTypeIcon(item.type)}</Text>
					<Text style={[styles.cardType, isMemory ? styles.cardTypeMemory : styles.cardTypeMilestone]}>
						{isMemory ? 'Memory' : 'Investment'}
					</Text>
				</HStack>
				<Text style={styles.cardTitle}>{item.title}</Text>
				{item.description ? (
					<Text style={styles.cardDesc}>{item.description}</Text>
				) : null}
				{hasAttachments && item.attachments[0]?.storageKey ? (
					<View style={styles.imageContainer}>
						<Image
							source={{ uri: getR2PublicUrl(item.attachments[0].storageKey) }}
							style={styles.attachmentImage}
							contentFit="cover"
						/>
					</View>
				) : null}
			</VStack>
		</HStack>
	);
};

interface MemoryTimelineProps {
	investorId?: string;
	goalId?: string;
}

export function MemoryTimeline({ investorId, goalId }: MemoryTimelineProps) {
	const currentMember = useMembersStore(s => s.currentMember);
	const resolvedId = investorId || currentMember?.id || '';
	const router = useRouter();

	// Use general timeline or goal-specific timeline based on props
	const generalTimeline = useTimeline(resolvedId);
	const goalTimeline = useGoalTimeline(goalId || '');

	const { data: timelineResp, isLoading } = goalId ? goalTimeline : generalTimeline;
	const timeline = timelineResp?.data || [];

	const handleAddMemory = () => {
		router.push({
			pathname: "/(memories)/add-memory",
			params: goalId ? { goalId } : {}
		} as any);
	};

	if (isLoading) {
		return (
			<VStack style={styles.container}>
				<ListSkeleton />
			</VStack>
		);
	}

	return (
		<VStack style={styles.container}>

			{/* Header */}
			<HStack style={styles.headerRow}>
				<Text style={styles.header}>{goalId ? 'Goal Timeline' : 'Timeline'}</Text>
				<Pressable style={styles.addBtn} onPress={handleAddMemory}>
					<HStack space="sm" style={styles.addBtnInner}>
						<Text style={styles.addBtnIcon}>+</Text>
						<Text style={styles.addBtnText}>Add Memory</Text>
					</HStack>
				</Pressable>
			</HStack>

			{/* Timeline List */}
			{timeline.length === 0 ? (
				<NoData message="No memories or milestones yet" />
			) : (
				<FlatList
					data={timeline}
					keyExtractor={(item: any) => item.id}
					renderItem={({ item, index }) => (
						<TimelineItem item={item} isLast={index === timeline.length - 1} />
					)}
					scrollEnabled={false}
					contentContainerStyle={styles.listContent}
				/>
			)}
		</VStack>
	);
}

const styles = StyleSheet.create({
	container: {
		paddingVertical: 8,
	},
	headerRow: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		marginBottom: 16,
		paddingHorizontal: 4,
	},
	header: {
		fontWeight: 'bold',
		fontSize: 17,
		color: '#0f172a',
	},
	addBtn: {
		backgroundColor: '#eff6ff',
		borderRadius: 20,
		paddingVertical: 8,
		paddingHorizontal: 14,
		borderWidth: 1,
		borderColor: '#bfdbfe',
	},
	addBtnInner: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	addBtnIcon: {
		fontSize: 18,
		fontWeight: '700',
		color: '#1d4ed8',
	},
	addBtnText: {
		fontSize: 14,
		fontWeight: '600',
		color: '#1d4ed8',
	},
	listContent: {
		paddingBottom: 16,
	},
	timelineRow: {
		flexDirection: 'row',
		minHeight: 80,
	},
	dateColumn: {
		width: 44,
		alignItems: 'center',
		paddingTop: 4,
	},
	dateDay: {
		fontSize: 18,
		fontWeight: '700',
		color: '#0f172a',
	},
	dateMonth: {
		fontSize: 12,
		fontWeight: '600',
		color: '#64748b',
		textTransform: 'uppercase',
	},
	dateYear: {
		fontSize: 11,
		color: '#94a3b8',
	},
	lineColumn: {
		width: 24,
		alignItems: 'center',
	},
	dot: {
		width: 12,
		height: 12,
		borderRadius: 6,
		marginTop: 8,
		zIndex: 1,
	},
	dotMemory: {
		backgroundColor: '#3b82f6',
	},
	dotMilestone: {
		backgroundColor: '#10b981',
	},
	line: {
		width: 2,
		flex: 1,
		backgroundColor: '#e2e8f0',
		marginTop: -2,
	},
	card: {
		flex: 1,
		borderRadius: 14,
		padding: 14,
		marginBottom: 12,
		borderWidth: 1,
	},
	cardMemory: {
		backgroundColor: '#f8faff',
		borderColor: '#dbeafe',
	},
	cardMilestone: {
		backgroundColor: '#f0fdf4',
		borderColor: '#bbf7d0',
	},
	cardHeader: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 6,
	},
	cardIcon: {
		fontSize: 14,
	},
	cardType: {
		fontSize: 11,
		fontWeight: '700',
		textTransform: 'uppercase',
		letterSpacing: 0.5,
	},
	cardTypeMemory: {
		color: '#3b82f6',
	},
	cardTypeMilestone: {
		color: '#10b981',
	},
	cardTitle: {
		fontSize: 15,
		fontWeight: '600',
		color: '#0f172a',
	},
	cardDesc: {
		fontSize: 13,
		color: '#64748b',
	},
	imageContainer: {
		borderRadius: 10,
		overflow: 'hidden',
		marginTop: 4,
	},
	attachmentImage: {
		width: '100%',
		height: 160,
		borderRadius: 10,
	}
});
