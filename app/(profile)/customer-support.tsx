import { router } from "expo-router";
import { Pressable } from "@/components/ui/pressable";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { Surface } from "@/components/ui/surface";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function CustomerSupportScreen() {
  const colorScheme = useColorScheme();
  const iconColor = Colors[colorScheme ?? "light"].text;

  return (
    <ScreenLayout navbarPage={false}>
      <VStack space="lg" className="pb-24">
        <HStack className="items-center px-4 pt-4 gap-3">
          <Pressable onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={28} color={iconColor} />
          </Pressable>
          <Text className="text-2xl font-semibold">Customer Support 24x7</Text>
        </HStack>

        <Surface className="w-full">
          <VStack>
            <HStack space="md" className="items-center px-4 py-4">
              <MaterialIcons name="phone" size={28} color={iconColor} />
              <VStack>
                <Text className="text-xs text-gray-500 dark:text-gray-400">Phone</Text>
                <Text className="text-base">+91 1800-XXX-XXXX</Text>
              </VStack>
            </HStack>

            <HStack space="md" className="items-center px-4 py-4">
              <MaterialIcons name="email" size={28} color={iconColor} />
              <VStack>
                <Text className="text-xs text-gray-500 dark:text-gray-400">Email</Text>
                <Text className="text-base">support@finhite.com</Text>
              </VStack>
            </HStack>
          </VStack>
        </Surface>
      </VStack>
    </ScreenLayout>
  );
}
