import React from 'react';
import { View } from 'react-native';

import RecentOrders from '@/components/order/recent-orders';
import AllOrders from '@/components/order/all-orders';
import type { Order } from './order-card';

type Props = {
	orders?: Order[];
	onPress?: (order: Order) => void;
};

function sampleOrders(): Order[] {
	const now = new Date();
	const iso = (d: Date) => d.toISOString();

	const today = new Date(now);
	const threeDays = new Date(now);
	threeDays.setDate(now.getDate() - 3);
	const eightDays = new Date(now);
	eightDays.setDate(now.getDate() - 8);

	return [
		{ id: '1', fundName: 'Aditya Birla Sun Life MNC Fund', investedAmount: 3999, currentValue: 4068, date: iso(today), gainPercent: 1.72 },
		{ id: '2', fundName: 'Aditya Birla Sun Life India GenNext Fund', investedAmount: 12000, currentValue: 11600, date: iso(threeDays), gainPercent: -3.33 },
		{ id: '3', fundName: 'Aditya Birla Sun Life Resurgent India Fund', investedAmount: 6000, currentValue: 6348, date: iso(eightDays), gainPercent: 5.8 },
	];
}

export default function OrdersList({ orders, onPress }: Props) {
	const data = orders ?? sampleOrders();

	return (
		<View>
			<RecentOrders orders={data} onPress={onPress} />
			<AllOrders orders={data} onPress={onPress} />
		</View>
	);
}

export { default as RecentOrdersComponent } from './recent-orders';
export { default as AllOrdersComponent } from './all-orders';
