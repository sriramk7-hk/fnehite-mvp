import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import React, { useRef, useState } from 'react';
import { View, FlatList, Dimensions, StyleSheet, NativeSyntheticEvent, NativeScrollEvent, Pressable } from "react-native"
 import { InvestmentCard } from './investment-card';
import { ACCENT_COLORS } from '@/constants/theme'
import { Button, ButtonText } from '@/components/ui/button'
import { Center } from '@/components/ui/center'
import { router } from "expo-router";

const DATA = [
	{id: 1, header: "Growth", description: "AHC"},
	{id: 2, header: "Ultra-Growth", description: "AQWE"},
	{id: 3, header: "Income", description: "INCO"},
	{id: 4, header: "Value", description: "VAL"},
]

const WINDOW_WIDTH = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;
const ITEM_WIDTH = Math.round(WINDOW_WIDTH - 28);
const ITEM_HEIGHT = Math.round(WINDOW_HEIGHT * 0.8);
const SPACING = 16;

export default function PortfolioList({}) {
	const [activeIndex, setActiveIndex] = useState(0);
	const listRef = useRef<FlatList<any> | null>(null);

	const onMomentumScrollEnd = (ev: NativeSyntheticEvent<NativeScrollEvent>) => {
		const offsetX = ev.nativeEvent.contentOffset.x;
		const index = Math.round(offsetX / (ITEM_WIDTH + SPACING));
		setActiveIndex(index);
	}

	const renderPagination = () => (
		<View style={styles.pagination}>
			{DATA.map((_, i) => (
				<Pressable
					key={i}
					onPress={() => listRef.current?.scrollToOffset({ offset: i * (ITEM_WIDTH + SPACING), animated: true })}
					style={[
						styles.dot,
						i === activeIndex ? styles.dotActive : undefined,
						{ backgroundColor: i === activeIndex ? ACCENT_COLORS.finhite_blue : '#E6EEF9' }
					]}
				/>
			))}
		</View>
	)

	function handleNavigateConfirmNavigation() {
	    router.push("/(transaction)/confirm-transaction")
	 }

	return (
		<View>
			<FlatList
				ref={listRef}
				data={DATA}
				keyExtractor={(item) => String(item.id)}
				horizontal
				showsHorizontalScrollIndicator={false}
				snapToInterval={ITEM_WIDTH + SPACING}
				decelerationRate='fast'
				snapToAlignment='start'
				onMomentumScrollEnd={onMomentumScrollEnd}
						renderItem={({ item, index }) => (
							<View key={index} style={{ width: ITEM_WIDTH, marginRight: SPACING }}>
								<InvestmentCard item={item} cardWidth={ITEM_WIDTH} cardHeight={ITEM_HEIGHT} />
							</View>
						)}
				/>
				{renderPagination()}
				<Center>
					<Button
						size="lg"
						action="primary"
						style={{ width: ITEM_WIDTH, marginTop: 16, borderRadius: 14, backgroundColor: ACCENT_COLORS.finhite_blue }}
						onPress={() => {
							// TODO: wire selection action
							console.log('Select portfolio pressed', DATA[activeIndex]);
						}}
					>
						<ButtonText className="text-white" onPress={() => handleNavigateConfirmNavigation()}>Select this portfolio</ButtonText>
					</Button>
				</Center>
		</View>
	)
}

const styles = StyleSheet.create({
	pagination: {
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		marginTop: 12,
		gap: 8,
	},
	dot: {
		width: 10,
		height: 10,
		borderRadius: 12,
		marginHorizontal: 6,
		backgroundColor: '#E6EEF9',
	},
	dotActive: {
		width: 22,
		height: 10,
		borderRadius: 12,
	}
})