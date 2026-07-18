import { useRef } from "react";
import { ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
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
		<ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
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
		</ImageBackground>
	);
}
