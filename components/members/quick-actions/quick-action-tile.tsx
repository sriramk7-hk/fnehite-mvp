import React, { useRef } from "react";
import { Animated, Pressable, StyleSheet } from "react-native";
import type { LucideIcon } from "lucide-react-native";
import { Center } from "@/components/ui/center";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";

type Props = {
	label: string;
	icon: LucideIcon;
	iconColor: string;
	tileBg: string;
	onPress: () => void;
};

export function QuickActionTile({ label, icon: Icon, iconColor, tileBg, onPress }: Props) {
	const scale = useRef(new Animated.Value(1)).current;

	const handlePressIn = () => {
		Animated.spring(scale, { toValue: 0.92, useNativeDriver: true, speed: 20 }).start();
	};

	const handlePressOut = () => {
		Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 4, tension: 40 }).start();
	};

	return (
		<VStack space="sm" style={styles.wrapper}>
			<Animated.View style={{ width: "100%", transform: [{ scale }] }}>
				<Pressable
					onPress={onPress}
					onPressIn={handlePressIn}
					onPressOut={handlePressOut}
					style={[styles.tile, { backgroundColor: tileBg }]}
				>
					<Center className="h-full">
						<Icon size={26} color={iconColor} />
					</Center>
				</Pressable>
			</Animated.View>
			<Text numberOfLines={2} className="text-center text-xs font-semibold text-slate-700">
				{label}
			</Text>
		</VStack>
	);
}

const styles = StyleSheet.create({
	wrapper: {
		flex: 1,
		alignItems: "center",
	},
	tile: {
		width: "100%",
		aspectRatio: 1,
		borderRadius: 16,
		overflow: "hidden",
	},
});
