import { VStack } from "@/components/ui/vstack";
import { Center } from "@/components/ui/center";
import { Surface } from "@/components/ui/surface";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Text } from "@/components/ui/text";

export const NoData = ({ message = "No data found." }: { message?: string }) => (
  <Center>
    <Surface className="p-8 items-center justify-center">
      <VStack space="md" className="items-center">
        <IconSymbol name="0.circle" size={48} color="#a1a1aa" />
        <Text className="text-center text-lg text-gray-500 dark:text-gray-400">{message}</Text>
      </VStack>
    </Surface>
  </Center>
);