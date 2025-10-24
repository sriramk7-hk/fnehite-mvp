import { Surface } from "@/components/ui/surface";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import { ScrollView } from "react-native";
import SmallGraph from "../small-graph";
import type { Fund } from "@/types/component-types";


interface WatchlistProps {
  funds: Fund[];
}

export const FundWatchlist = ({ funds }: WatchlistProps) => {

  return (
    <VStack space="md">
      <Text size="xl">Watchlist</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <HStack space="sm">
            {funds.map((fund) => (
              <Surface key={fund.id} className="w-56 mr-4 p-4">
                <VStack space="xs">
                  <Text className="text-lg font-semibold dark:text-white">
                    {fund.name}
                  </Text>
                  <Text className="text-sm text-gray-400">{fund.symbol}</Text>
                  <Text
                    className={`text-xl font-medium ${
                      fund.change.startsWith("+") ? "text-green-500" : "text-red-500"}`}>
                    {fund.change}
                  </Text>
                  <SmallGraph sampleData={fund.graphData || []} />
                </VStack>
              </Surface>
            ))}
          </HStack>
      </ScrollView>
    </VStack>
  );
};