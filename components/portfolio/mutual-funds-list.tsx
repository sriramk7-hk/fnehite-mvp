
import React, { useState } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from '@/components/ui/text';
import { Image as UIImage } from '@/components/ui/image';
import { InitialAvatar } from '@/components/ui/InitialsAvatar';
import FundDetailDrawer from '@/components/portfolio/fund-detail-drawer';
import { Surface } from "@/components/ui/surface"
import { Heading } from "@/components/ui/heading"
import { VStack } from "@/components/ui/vstack"
import { HStack } from "@/components/ui/hstack"
import { getIndividualFunds, fundKeys } from "@/api/fund"
import { useQuery } from "@tanstack/react-query";
import { useMessage } from "@/context/MessageContext";
import { useFundStore } from '@/stores';
import { Actionsheet, ActionsheetBackdrop, ActionsheetContent, ActionsheetDragIndicatorWrapper, ActionsheetDragIndicator } from "@/components/ui/actionsheet"
import { ListSkeleton } from "@/components/ui/loader-skeleton"
import { Divider } from '@/components/ui/divider';
import TouchableOpacityLink from '@/components/ui/touchableopacitylink';

const MutualFundsList: React.FC = () => {
	const router = useRouter();
	const [selectedFund, setSelectedFund] = useState<any | null>(null);
	const [drawerVisible, setDrawerVisible] = useState(false);
	const { showMessage } = useMessage();


	const { data, isLoading, isError, error } = useQuery({
		queryKey: fundKeys.individual,
		queryFn: getIndividualFunds
	});

	const funds = data?.funds || [];

	React.useEffect(() => {
		if (isError) {
		showMessage({ type: 'error', message: (error as any)?.message || 'Failed to load funds' });
		}
	}, [isError, error]);


	const handleSelectFund = (fund: any) => {
		setSelectedFund(fund);
		useFundStore.getState().setCurrentFund(fund)
		setDrawerVisible(true);
	};

	const handleCloseDrawer = () => {
		setDrawerVisible(false);
		setTimeout(() => setSelectedFund(null), 300);
	};

	return (
		<Surface className='p-4'>
			<VStack space="md">
				<HStack className="items-center justify-between">
					<Heading size="xl">Funds</Heading>
					<TouchableOpacityLink
						badge
						text="View All"
						onPress={() => router.push('/(investment)/all-funds')}
					/>
				</HStack>
				{
					isLoading && <ListSkeleton />
				}
				<VStack>
					{
						funds.length && funds.map((item: any,  index: number) => {

							let isLastItem = funds.length === index+1

							return (
								<React.Fragment key={index}>
									<TouchableOpacity onPress={() => handleSelectFund(item)} activeOpacity={0.8}>
										<View style={styles.itemRow}>
											{item.amcLogo ? (
												<UIImage source={item.amcLogo} style={styles.logo} resizeMode="contain" />
											) : (
												<InitialAvatar name={item.name} size={44} />
											)}
											<View style={styles.infoContainer}>
												<Text style={styles.name}>{item.name}</Text>
											</View>
											<View style={styles.priceContainer}>
												<Text style={styles.price}>{item.analytics.nav || 0}</Text>
												<Text style={[styles.change, { color: item.analytics.changeValue >= 0 ? '#1DCB6C' : '#F75555' }]}> 
													{item.analytics.changeValue >= 0 ? '▲' : '▼'}{item.analytics.changePercent || 0}%
												</Text>
											</View>
										</View>
									</TouchableOpacity>
									{!isLastItem && <Divider />}
								</React.Fragment>
							)
						})
					}
				</VStack>

				<Actionsheet isOpen={drawerVisible} onClose={handleCloseDrawer}>
					<ActionsheetBackdrop />
					<ActionsheetContent>
					<ActionsheetDragIndicatorWrapper>
						<ActionsheetDragIndicator />
					</ActionsheetDragIndicatorWrapper>
					{selectedFund && (
						<FundDetailDrawer onFundClose={handleCloseDrawer} />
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
		borderRadius: 8,
		marginRight: 12,
		backgroundColor: '#fff',
	},
	infoContainer: {
		flex: 1,
		justifyContent: 'center',
	},
	name: {
		fontWeight: '600',
		fontSize: 12,
		color: '#222',
	},
	priceContainer: {
		alignItems: 'flex-end',
		minWidth: 60,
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
});

export default MutualFundsList;
