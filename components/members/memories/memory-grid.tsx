import { StyleSheet, View } from "react-native";
import { NoData } from "@/components/ui/no-data";
import { ListSkeleton } from "@/components/ui/loader-skeleton";
import { MemoryGridCard, type MemoryCardData } from "./memory-grid-card";

type Props = {
	memories: MemoryCardData[];
	isLoading?: boolean;
	onPressMemory?: (memory: MemoryCardData) => void;
};

export function MemoryGrid({ memories, isLoading, onPressMemory }: Props) {
	if (isLoading) return <ListSkeleton />;
	if (!memories || memories.length === 0) {
		return <NoData message="No memories captured yet." />;
	}

	return (
		<View style={styles.grid}>
			{memories.map((memory) => (
				<View key={memory.id} style={styles.cell}>
					<MemoryGridCard memory={memory} onPress={onPressMemory} />
				</View>
			))}
		</View>
	);
}

const styles = StyleSheet.create({
	grid: {
		flexDirection: "row",
		flexWrap: "wrap",
		marginHorizontal: -6,
	},
	cell: {
		width: "50%",
		paddingHorizontal: 6,
		paddingBottom: 12,
	},
});
