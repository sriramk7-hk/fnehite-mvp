import React from "react"
import { Pressable } from "@/components/ui/pressable"
import { HStack } from "./hstack"
import { VStack } from "./vstack"
import { Text } from "./text"
import { StyleSheet, ScrollView, View } from "react-native"
import { THEME_COLORS, THEME_TITLE_COLOR } from "@/constants/theme"

interface SelectableHorizontalListProps {
	list?: any[],
	selected?: string,
	header?: string,
	onSelect: Function
}

export default function SelectableHorizontalList({ list=[], selected="", header, onSelect }: SelectableHorizontalListProps) {

	return (
		<VStack space="md">
			{
				header ?
					<Text style={styles.headerColor} size="lg">{header}</Text>
				: null
			}
			<ScrollView horizontal showsHorizontalScrollIndicator={false}>
				<HStack space="lg">
					{
						list.map((val, ind) => (
							<Pressable key={ind} onPress={() => onSelect(val.id)}>
								{({pressed}) => {
									let isActive = pressed || selected === val.id
									return (
										<View style={[styles.pressableItemStyle, isActive ? styles.activeStyle : styles.inActiveStyle]}>
											<Text style={[styles.pressableTextStyle, isActive ? styles.activeTextStyle : styles.inActiveTextStyle]}>{val.name}</Text>
										</View>
									)
								}}
							</Pressable>
						))
					}
				</HStack>
			</ScrollView>
		</VStack>
	)
}

const styles = StyleSheet.create({
	pressableItemStyle: {
		padding: 10,
		borderRadius: 10
	},
	activeStyle: {
		backgroundColor: THEME_COLORS["500"]
	},
	inActiveStyle: {
		backgroundColor: THEME_COLORS["50"]
	},

	pressableTextStyle: {
		fontSize: 16,
		fontWeight: 500
	},
	activeTextStyle: {
		color: THEME_COLORS["50"]
	},
	inActiveTextStyle: {
		color: THEME_COLORS["500"]
	},

	headerColor: {
		color: THEME_TITLE_COLOR
	},
})