import { Surface } from "@/components/ui/surface";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import constants from "@/constants/constants";
import { ThemedText } from "../themed-text";

export default function HomeCard({
  totalAssets = "12,00,000",
  totalMembers = 4,
}: {
  totalAssets?: string;
  totalMembers?: number;
}) {

  return (
    <Surface className="w-full p-6" themed>
      <HStack className="w-full">
        <VStack className="flex-3 pr-4 flex-grow" space="xs">
          <ThemedText themed>Assets</ThemedText>
          <ThemedText type="title" themed>{constants.CURRENCY_SYMBOL}{totalAssets}</ThemedText>
        </VStack>
        <VStack className="items-end">
          <ThemedText themed>Total Members</ThemedText>
          <ThemedText type="title" themed>{totalMembers.toString().padStart(2, "0")}</ThemedText>
        </VStack>
      </HStack>
    </Surface>
  );
}