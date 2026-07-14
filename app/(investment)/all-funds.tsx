import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AllFundsView } from '@/components/portfolio/all-funds-view';

export default function AllFundsRoute() {
	return (
		<SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }} edges={['top', 'bottom']}>
			<View style={{ flex: 1 }}>
				<AllFundsView />
			</View>
		</SafeAreaView>
	);
}
