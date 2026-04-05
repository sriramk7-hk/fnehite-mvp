import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Surface } from '@/components/ui/surface';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import TouchableOpacityLink from '@/components/ui/touchableopacitylink';
import { useTimeline } from '@/hooks/useMemories';
import { useMembersStore } from '@/stores/membersStore';
import { ListSkeleton } from '@/components/ui/loader-skeleton';

const getTypeIcon = (type: string) => {
	switch (type) {
		case 'MEMORY': return '📷';
		case 'MILESTONE': return '💰';
		default: return '📌';
	}
};

interface MemoryTimelinePreviewProps {
	onViewAll: () => void;
	onAddMemory: () => void;
}

export function MemoryTimelinePreview({ onViewAll, onAddMemory }: MemoryTimelinePreviewProps) {
	const currentMember = useMembersStore(s => s.currentMember);
	const { data: timelineResp, isLoading } = useTimeline(currentMember?.id || '');

	const timeline = timelineResp?.data || [];
	const previewItems = timeline.slice(0, 3);

	return (
		<Surface style={styles.card}>
			<VStack space="md">
				<HStack style={styles.headerRow}>
					<Text style={styles.header}>Memories</Text>
					<HStack space="sm">
						<TouchableOpacityLink badge text="+ Add" onPress={onAddMemory} />
						<TouchableOpacityLink badge text="View All" onPress={onViewAll} />
					</HStack>
				</HStack>

				{isLoading ? (
					<ListSkeleton />
				) : previewItems.length === 0 ? (
					<Pressable style={styles.emptyState} onPress={onAddMemory}>
						<Text style={styles.emptyIcon}>📷</Text>
						<Text style={styles.emptyTitle}>No memories yet</Text>
						<Text style={styles.emptySub}>Tap to capture your first milestone</Text>
					</Pressable>
				) : (
					previewItems.map((item: any, idx: number) => {
						const date = new Date(item.date);
						const isMemory = item.type === 'MEMORY';
						return (
							<HStack key={item.id || idx} space="md" style={styles.previewRow}>
								<View style={[styles.typeDot, isMemory ? styles.dotMemory : styles.dotMilestone]} />
								<VStack style={{ flex: 1 }}>
									<Text style={styles.previewTitle} numberOfLines={1}>{item.title}</Text>
									<Text style={styles.previewDate}>
										{date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
									</Text>
								</VStack>
								<Text style={styles.typeEmoji}>{getTypeIcon(item.type)}</Text>
							</HStack>
						);
					})
				)}
			</VStack>
		</Surface>
	);
}

const styles = StyleSheet.create({
	card: {
		borderRadius: 16,
		padding: 16,
		backgroundColor: '#fff',
	},
	headerRow: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	header: {
		fontWeight: 'bold',
		fontSize: 17,
		color: '#0f172a',
	},
	emptyState: {
		alignItems: 'center',
		paddingVertical: 24,
		backgroundColor: '#f8fafc',
		borderRadius: 12,
		borderWidth: 1,
		borderColor: '#e2e8f0',
		borderStyle: 'dashed',
	},
	emptyIcon: {
		fontSize: 32,
		marginBottom: 8,
	},
	emptyTitle: {
		fontSize: 15,
		fontWeight: '600',
		color: '#334155',
	},
	emptySub: {
		fontSize: 13,
		color: '#94a3b8',
		marginTop: 2,
	},
	previewRow: {
		alignItems: 'center',
		paddingVertical: 6,
	},
	typeDot: {
		width: 10,
		height: 10,
		borderRadius: 5,
	},
	dotMemory: {
		backgroundColor: '#3b82f6',
	},
	dotMilestone: {
		backgroundColor: '#10b981',
	},
	previewTitle: {
		fontSize: 14,
		fontWeight: '600',
		color: '#1e293b',
	},
	previewDate: {
		fontSize: 12,
		color: '#94a3b8',
	},
	typeEmoji: {
		fontSize: 18,
	},
});
