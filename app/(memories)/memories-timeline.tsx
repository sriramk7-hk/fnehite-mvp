import { useRef } from "react";
import { ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container";
import { MemoryTimeline } from "@/components/memories/memory-timeline";

export default function MemoriesTimelinePage() {
	const loadMoreRef = useRef<(() => void) | null>(null);

	return (
		<ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
			<ScreenLayout
				className="flex-1"
				fixedHeader={<MemberInfoBadgeContainer />}
				onEndReached={() => loadMoreRef.current?.()}
			>
				<VStack space="xl">
					<MemoryTimeline onEndReachedRef={loadMoreRef} />
				</VStack>
			</ScreenLayout>
		</ImageBackground>
	);
}
