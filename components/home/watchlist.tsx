import { Surface } from "@/components/ui/surface";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import { ScrollView } from "react-native";
import SmallGraph from "../small-graph";
import type { Fund } from "@/types/component-types";
import { ThemedText } from "../themed-text";

interface WatchlistProps {
  funds: Fund[];
}

export const FundWatchlist = ({ funds }: WatchlistProps) => {

  return (
      <VStack space="md">
        <ThemedText themed type="subtitle">Watchlist</ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <HStack space="sm">
              {funds.map((fund) => (
                <Surface key={fund.id} className="w-auto p-4">
                  <VStack space="xs">
                    <Text className="text-lg font-semibold">
                      {fund.name}
                    </Text>
                    <Text className="text-sm">{fund.symbol}</Text>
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