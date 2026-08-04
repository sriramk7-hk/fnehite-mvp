import { useState } from "react";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Pressable } from "@/components/ui/pressable";
import { Spinner } from "@/components/ui/spinner";
import type { MenuItemType } from "@/data/profile-menu";
import { useFinhiteTheme } from "@/hooks/use-finhite-theme";
import { MaterialIcons } from "@expo/vector-icons";
import { ChevronRightIcon, Icon } from "../ui/icon";

type MenuItemProps = MenuItemType;

export const MenuItem = ({ icon, label, onPress, right }: MenuItemProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const theme = useFinhiteTheme();
  const iconColor = theme.ink;

  const handlePress = async () => {
    if (right) return;
    setIsLoading(true);
    try {
      await onPress();
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const content = (
    <HStack space="md" className="flex-1 items-center">
      <MaterialIcons name={icon} size={28} color={iconColor} />
      <Text className="flex-1" style={{ color: theme.ink }}>{label}</Text>
      {isLoading ? (
        <Spinner animating={true} size="small" />
      ) : right ? (
        right
      ) : (
        <Icon as={ChevronRightIcon} size="2xl" color={iconColor} />
      )}
    </HStack>
  );

  if (right) {
    return <HStack className="py-3 px-4">{content}</HStack>;
  }

  return (
    <Pressable onPress={handlePress} disabled={isLoading} className="py-3 px-4">
      {content}
    </Pressable>
  );
};
