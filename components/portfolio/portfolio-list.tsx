import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { View, FlatList } from "react-native"
 import { InvestmentCard } from './investment-card';

const data = [
	{id: 1, header: "Growth", description: "AHC"},
	{id: 2, header: "Ultra-Growth", description: "AQWE"},
	{id: 3, header: "Ultra-Growth", description: "AQWE"},
	{id: 4, header: "Ultra-Growth", description: "AQWE"},
	{id: 5, header: "Ultra-Growth", description: "AQWE"},
	{id: 6, header: "Ultra-Growth", description: "AQWE"},
	{id: 7, header: "Ultra-Growth", description: "AQWE"}
]

export default function PortfolioList({}) {

	const renderPagination = () => {
	    return (
	      <View className='flex-row justify-center mt-4'>
	        {data.map((val, index) => (
	          <View key={index} className='h-7 w-7 bg-slate-400' />
	        ))}
	      </View>
	    );
	}

	return (
		<View>
	      <FlatList
	        data={data}
	        renderItem={({ item }) => <InvestmentCard item={item} />}
	        horizontal={true}
	        pagingEnabled={true}
	        showsHorizontalScrollIndicator={false}
	      />
	      {/*{renderPagination()}*/}
	    </View>
	)
}