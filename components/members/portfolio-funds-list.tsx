import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Surface } from "@/components/ui/surface";
import { Text } from "@/components/ui/text";
import type { Fund } from "@/types/component-types";

interface PortfolioFundsListProps {
  funds: Fund[];
}

export default function PortfolioFundsList({ funds }: PortfolioFundsListProps) {
  return (
    <VStack space="sm">
      {funds.map((fund) => (
        <HStack key={fund.id} className="items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <VStack>
                <Text className="text-2xl font-bold">{fund.symbol}</Text>
                <Text className="text-xs text-gray-400">{fund.name}</Text>
            </VStack>
            <Text
                className={`text-lg font-semibold ${
                fund.change.startsWith("+")
                    ? "text-green-500"
                    : "text-red-500"
                }`}
            >
                {fund.change}
            </Text>
        </HStack>
      ))}
    </VStack>
  );
}