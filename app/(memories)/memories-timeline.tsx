import { useRef } from "react";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { MemoryTimeline } from "@/components/memories/memory-timeline";
import { TimelineHeader } from "@/components/memories/timeline-header";
import { useMembersStore } from "@/stores/membersStore";
import { useTimeline } from "@/hooks/useMemories";
import { TIMELINE_ENTRY_TYPE } from "@/enums/memory";

export default function MemoriesTimelinePage() {
	const loadMoreRef = useRef<(() => void) | null>(null);
	const currentMember = useMembersStore((s) => s.currentMember);
	const { data } = useTimeline(currentMember?.id || "");
	const memoryCount = (data?.data ?? []).filter((e) => e.type === TIMELINE_ENTRY_TYPE.MEMORY).length;

	return (
		<ScreenLayout
			className="flex-1"
			fixedHeader={
				<TimelineHeader
					memberName={currentMember?.name || ""}
					memoryCount={memoryCount}
				/>
			}
			onEndReached={() => loadMoreRef.current?.()}
		>
			<VStack space="xl">
				<MemoryTimeline
					investorId={currentMember?.id}
					onEndReachedRef={loadMoreRef}
				/>
			</VStack>
		</ScreenLayout>
	);
}
