import { useMemo } from "react";
import { Pressable } from "react-native";
import { useRouter } from "expo-router";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import { useTimeline } from "@/hooks/useMemories";
import { useMembersStore } from "@/stores/membersStore";
import { MemoryGrid } from "@/components/members/memories/memory-grid";
import type { MemoryCardData } from "@/components/members/memories/memory-grid-card";
import { MEMORIES_PREVIEW_COUNT } from "@/constants/member-portfolio";
import { ACCENT_COLORS } from "@/constants/theme";

export function MemoriesTab() {
	const router = useRouter();
	const currentMember = useMembersStore((s) => s.currentMember);
	const { data: timelineResp, isLoading } = useTimeline(currentMember?.id || "");

	const memories: MemoryCardData[] = useMemo(() => {
		const rows = timelineResp?.data || [];
		return rows.map((m: any) => ({
			id: String(m.id ?? m._id ?? m.date),
			title: m.title || "Memory",
			date: m.date || m.memoryDate || new Date().toISOString(),
			description: m.description,
			storageKey: m.attachments?.[0]?.storageKey,
			isMilestone: m.type === "MILESTONE",
		}));
	}, [timelineResp]);

	const previewMemories = memories.slice(0, MEMORIES_PREVIEW_COUNT);

	const handleAddMemory = () => router.push("/(memories)/add-memory");
	const handleViewAll = () => router.push("/(memories)/memories-timeline");

	return (
		<VStack space="md">
			<HStack className="items-center justify-between">
				<Text className="text-lg font-bold text-slate-900">Memories</Text>
				<HStack space="lg" className="items-center">
					<Pressable onPress={handleAddMemory}>
						<Text style={{ color: ACCENT_COLORS.finhite_blue, fontWeight: "600" }}>+ Add</Text>
					</Pressable>
					<Pressable onPress={handleViewAll}>
						<Text style={{ color: ACCENT_COLORS.finhite_blue, fontWeight: "600" }}>View all ›</Text>
					</Pressable>
				</HStack>
			</HStack>
			<MemoryGrid
				memories={previewMemories}
				isLoading={isLoading}
				onPressMemory={handleViewAll}
			/>
		</VStack>
	);
}
