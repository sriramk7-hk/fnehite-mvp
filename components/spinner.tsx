import { VStack } from "@/components/ui/vstack";
import { Center } from "@/components/ui/center";
import { Spinner as GluestackSpinner } from "@/components/ui/spinner";
import { Text } from "@/components/ui/text";

interface SpinnerProps {
  message?: string;
  size?: "small" | "large";
}

export const Spinner = ({ message = "Loading...", size = "large" }: SpinnerProps) => (
  <Center className="w-full h-full">
    <VStack space="md" className="items-center">
      <GluestackSpinner size={size} />
      <Text className="text-gray-500 dark:text-gray-400">{message}</Text>
    </VStack>
  </Center>
);