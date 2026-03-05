
import React, { useState } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from '@/components/ui/text';
import { Image as UIImage } from '@/components/ui/image';
import { LineChart } from 'react-native-chart-kit';
import { InitialAvatar } from '@/components/ui/InitialsAvatar';
import FundDetailDrawer from '@/components/portfolio/fund-detail-drawer';
import { Surface } from "@/components/ui/surface"
import { Heading } from "@/components/ui/heading"
import { VStack } from "@/components/ui/vstack"
import { Actionsheet, ActionsheetBackdrop, ActionsheetContent, ActionsheetDragIndicatorWrapper, ActionsheetDragIndicator } from "@/components/ui/actionsheet"

const fundLogos: Record<string, any> = {
  BBCA: require('../../assets/images/react-logo.png'),
  TLKM: require('../../assets/images/react-logo.png'),
  ASII: require('../../assets/images/react-logo.png'),
  HRUM: require('../../assets/images/react-logo.png'),
  PTPP: require('../../assets/images/react-logo.png'),
};

// Example trend data for each fund (replace with real data)
const mutualFunds = [
	{
		code: 'BBCA',
		name: 'Bank Central Asia',
		price: '$32,40',
		change: '+20%',
		changeValue: 20,
		trendData: [20, 22, 25, 24, 28, 30, 32],
	},
	{
		code: 'TLKM',
		name: 'Telkom Indonesia',
		price: '$12,83',
		change: '-17%',
		changeValue: -17,
		trendData: [15, 14, 13, 13, 12, 13, 12],
	},
	{
		code: 'ASII',
		name: 'Astra International',
		price: '$61,97',
		change: '+88%',
		changeValue: 88,
		trendData: [33, 40, 45, 50, 55, 60, 62],
	},
	{
		code: 'HRUM',
		name: 'Harum Energy',
		price: '$18,06',
		change: '+12%',
		changeValue: 12,
		trendData: [10, 12, 13, 15, 16, 17, 18],
	},
	{
		code: 'PTPP',
		name: 'PP(persero) Tbk',
		price: '$10,03',
		change: '-32%',
		changeValue: -32,
		trendData: [15, 14, 13, 12, 11, 10, 10],
	},
];

const chartWidth = 56;
const chartHeight = 32;

const MutualFundsList: React.FC = () => {
	const [selectedFund, setSelectedFund] = useState<any | null>(null);
	const [drawerVisible, setDrawerVisible] = useState(false);

	const handleSelectFund = (fund: any) => {
		setSelectedFund(fund);
		setDrawerVisible(true);
	};

	const handleCloseDrawer = () => {
		console.log("FGH")
		setDrawerVisible(false);
		setTimeout(() => setSelectedFund(null), 300); // Delay to allow drawer to close smoothly
	};

	return (
		<Surface className='p-4'>
			<VStack space="md">
				<Heading size="xl">Funds</Heading>
				<FlatList
					data={mutualFunds}
					keyExtractor={(item) => item.code}
					renderItem={({ item }) => (
						<TouchableOpacity onPress={() => handleSelectFund(item)} activeOpacity={0.8}>
							<View style={styles.itemRow}>
								{/* Use UIImage for logo, fallback to InitialAvatar if not found */}
								{fundLogos[item.code] ? (
									<UIImage source={fundLogos[item.code]} style={styles.logo} resizeMode="contain" />
								) : (
									<InitialAvatar name={item.name} size={44} />
								)}
								<View style={styles.infoContainer}>
									<Text style={styles.code}>{item.code}</Text>
									<Text style={styles.name}>{item.name}</Text>
								</View>
								<View style={styles.chartContainer}>
									<LineChart
										data={{
											labels: [],
											datasets: [{ data: item.trendData }],
										}}
										width={chartWidth}
										height={chartHeight}
										withDots={false}
										withShadow={false}
										withInnerLines={false}
										withOuterLines={false}
										withVerticalLabels={false}
										withHorizontalLabels={false}
										chartConfig={{
											backgroundGradientFrom: '#fff',
											backgroundGradientTo: '#fff',
											color: () => (item.changeValue >= 0 ? '#1DCB6C' : '#F75555'),
											strokeWidth: 2,
										}}
										style={{ paddingRight: 0, marginLeft: 4 }}
										bezier
									/>
								</View>
								<View style={styles.priceContainer}>
									<Text style={styles.price}>{item.price}</Text>
									<Text style={[styles.change, { color: item.changeValue >= 0 ? '#1DCB6C' : '#F75555' }]}> 
										{item.changeValue >= 0 ? '▲' : '▼'}{item.change}
									</Text>
								</View>
							</View>
						</TouchableOpacity>
					)}
					ItemSeparatorComponent={() => <View style={styles.separator} />}
					showsVerticalScrollIndicator={false}
				/>
				<Actionsheet isOpen={drawerVisible} onClose={handleCloseDrawer}>
	        <ActionsheetBackdrop />
	        <ActionsheetContent>
	          <ActionsheetDragIndicatorWrapper>
	            <ActionsheetDragIndicator />
	          </ActionsheetDragIndicatorWrapper>
	          {selectedFund && (
							<FundDetailDrawer fund={selectedFund} onClose={handleCloseDrawer} />
						)}
	        </ActionsheetContent>
	      </Actionsheet>
			</VStack>
		</Surface>
	);
};

const styles = StyleSheet.create({
	itemRow: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingVertical: 12,
		backgroundColor: 'transparent',
	},
	logo: {
		width: 44,
		height: 44,
		borderRadius: 22,
		marginRight: 12,
		backgroundColor: '#fff',
	},
	infoContainer: {
		flex: 1,
		justifyContent: 'center',
	},
	code: {
		fontWeight: 'bold',
		fontSize: 16,
		color: '#222',
	},
	name: {
		fontSize: 13,
		color: '#888',
	},
	chartContainer: {
		justifyContent: 'center',
		alignItems: 'center',
	},
	priceContainer: {
		alignItems: 'flex-end',
		minWidth: 70,
	},
	price: {
		fontWeight: 'bold',
		fontSize: 16,
		color: '#222',
	},
	change: {
		fontSize: 13,
		fontWeight: '600',
		marginTop: 2,
	},
	separator: {
		height: 1,
		backgroundColor: '#EEE',
		marginLeft: 56,
	},
});

export default MutualFundsList;
