import { VStack } from "@/components/ui/vstack";
import { Center } from "@/components/ui/center";
import { Surface } from "@/components/ui/surface";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Text } from "@/components/ui/text";
import { useFinhiteTheme } from "@/hooks/use-finhite-theme";

export const NoData = ({ message = "No data found." }: { message?: string }) => {
  const theme = useFinhiteTheme();
  return (
    <Center>
      <VStack space="md" className="items-center">
        <IconSymbol name="0.circle" size={48} color={theme.muted} />
        <Text className="text-center text-lg" style={{ color: theme.muted }}>{message}</Text>
      </VStack>
    </Center>
  );
};
