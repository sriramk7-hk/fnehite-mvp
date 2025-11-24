import { useState } from "react";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Pressable } from "@/components/ui/pressable";
import { Spinner } from "@/components/ui/spinner";
import type { MenuItemType } from "@/data/profile-menu";
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from "@expo/vector-icons";
import { ChevronRightIcon, Icon } from "../ui/icon";

type MenuItemProps = MenuItemType;

export const MenuItem = ({ icon, label, onPress }: MenuItemProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const colorScheme = useColorScheme();
  const iconColor = Colors[colorScheme ?? 'light'].text;

  const handlePress = async () => {
    setIsLoading(true);
    try {
      await onPress();
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Pressable onPress={handlePress} disabled={isLoading} className="py-3 px-4 active:bg-gray-100 dark:active:bg-gray-700">
      <HStack space="md" className="flex-1 justify-center">
        <MaterialIcons 
          name={icon} 
          size={28}
          color={iconColor}
        />
        <Text className="flex-1">{label}</Text>
        {isLoading ? (
          <Spinner animating={true} size="small" />
        ) : (
          <Icon
            as={ChevronRightIcon} 
            size="2xl" 
            color={iconColor}
          />
        )}
      </HStack>
    </Pressable>
  );
};