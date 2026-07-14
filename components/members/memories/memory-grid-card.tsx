import { Pressable, StyleSheet, View } from "react-native";
import { Image } from "expo-image";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import { getR2PublicUrl } from "@/utils/upload";

export type MemoryCardData = {
	id: string;
	title: string;
	date: string | Date;
	description?: string;
	storageKey?: string;
	isMilestone?: boolean;
};

type Props = {
	memory: MemoryCardData;
	onPress?: (memory: MemoryCardData) => void;
};

export function MemoryGridCard({ memory, onPress }: Props) {
	const dateLabel = new Date(memory.date).toLocaleDateString("en-IN", {
		month: "short",
		year: "numeric",
	});
	const uri = memory.storageKey ? getR2PublicUrl(memory.storageKey) : undefined;

	return (
		<Pressable
			onPress={onPress ? () => onPress(memory) : undefined}
			style={styles.card}
			disabled={!onPress}
		>
			<View style={styles.imageWrap}>
				{uri ? (
					<Image
						source={{ uri }}
						style={StyleSheet.absoluteFillObject}
						contentFit="cover"
						transition={200}
					/>
				) : (
					<FallbackContent title={memory.title} description={memory.description} isMilestone={memory.isMilestone} />
				)}
			</View>
			<VStack space="xs" style={styles.textArea}>
				<Text className="text-sm font-bold text-slate-900" numberOfLines={1}>
					{memory.title}
				</Text>
				<Text className="text-xs text-slate-500">{dateLabel}</Text>
			</VStack>
		</Pressable>
	);
}

function FallbackContent({
	title,
	description,
	isMilestone,
}: {
	title: string;
	description?: string;
	isMilestone?: boolean;
}) {
	return (
		<VStack style={styles.fallback} space="xs">
			<Text style={styles.fallbackLabel}>{isMilestone ? "INVESTMENT" : "MEMORY"}</Text>
			<Text style={styles.fallbackTitle} numberOfLines={2}>
				{title}
			</Text>
			{description ? (
				<Text style={styles.fallbackDesc} numberOfLines={1}>
					{description}
				</Text>
			) : null}
		</VStack>
	);
}

const styles = StyleSheet.create({
	card: {
		flex: 1,
		backgroundColor: "#fff",
		borderRadius: 14,
		overflow: "hidden",
		borderWidth: 1,
		borderColor: "#e2e8f0",
	},
	imageWrap: {
		aspectRatio: 1,
		backgroundColor: "#f1f5f9",
		overflow: "hidden",
	},
	textArea: {
		paddingHorizontal: 10,
		paddingVertical: 10,
	},
	fallback: {
		flex: 1,
		padding: 14,
		justifyContent: "center",
		backgroundColor: "#ecfeff",
	},
	fallbackLabel: {
		fontSize: 10,
		fontWeight: "700",
		color: "#0891b2",
		letterSpacing: 1,
	},
	fallbackTitle: {
		fontSize: 14,
		fontWeight: "700",
		color: "#0f172a",
	},
	fallbackDesc: {
		fontSize: 12,
		color: "#475569",
	},
});
