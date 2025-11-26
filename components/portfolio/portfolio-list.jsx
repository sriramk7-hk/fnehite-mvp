import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { View, FlatList } from "react-native"

const data = [
	{id: 1, header: "Growth", description: "AHC"},
	{id: 2, header: "Ultra-Growth", description: "AQWE"}
]

const InvestmentCard = ({ item }) => {
	let { header, description } = item
	return (
		<Card size="sm" variant="elevated" className="m-3">
	      <Heading size="md" className="mb-1">
	        {header}
	      </Heading>
	      <Text size="sm">{description}</Text>
	    </Card>
	)
}

export default function PortfolioList({}) {

	const renderPagination = () => {
	    return (
	      <View className='flex-row justify-center mt-4'>
	        {data.map((_, index) => (
	          <View key={index} className='h-8 w-8 rounded-full color-slate-400' />
	        ))}
	      </View>
	    );
	}

	return (
		<View>
	      <FlatList
	        data={data}
	        renderItem={({ item }) => <InvestmentCard item={item} />}
	        keyExtractor={(item) => item.id}
	        horizontal={true}
	        pagingEnabled={true}
	        showsHorizontalScrollIndicator={false}
	      />
	      {renderPagination()}
	    </View>
	)
}