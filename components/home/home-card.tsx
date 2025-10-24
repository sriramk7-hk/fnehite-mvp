import { Surface } from "@/components/ui/surface";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";

export default function HomeCard({
  totalAssets = "₹12,00,000",
  totalMembers = 4,
}: {
  totalAssets?: string;
  totalMembers?: number;
}) {

  return (
    <Surface className="w-full p-6">
      <HStack className="w-full">
        <VStack className="flex-3 pr-4 flex-grow" space="xs">
          <Text className="text-lg text-gray-400">Assets</Text>
          <Text className={`text-3xl font-bold`}>
            {totalAssets}
          </Text>
        </VStack>
        <VStack className="items-end">
          <Text className="text-lg text-gray-400">Total Members</Text>
          <Text className={`text-3xl font-semibold`}>
            {totalMembers}
          </Text>
        </VStack>
      </HStack>
    </Surface>
  );
}