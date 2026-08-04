import { router } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import { Alert } from "react-native";
import { MaterialIconsName } from "@/components/ui/icon";
import type { ReactNode } from "react";

export interface MenuItemType {
  id: string;
  icon: MaterialIconsName;
  label: string;
  onPress: () => Promise<void> | void;
  dividerAfter?: boolean;
  right?: ReactNode;
}

export const useProfileMenu = (extraItems: MenuItemType[] = []): MenuItemType[] => {
  const { logout } = useAuth();

  const handleNavigation = (screen: string) => {
    Alert.alert("Navigation", `Navigating to ${screen} screen`);
    // TODO: Implement actual navigation once screens are created
  };

  const menuItems: MenuItemType[] = [
    {
      id: "account",
      icon: "manage-accounts",
      label: "Account",
      onPress: () => handleNavigation("Account"),
    },
    {
      id: "customer-support",
      icon: "support-agent",
      label: "Customer Support 24x7",
      onPress: () => router.push("/(tabs)/(profile)/customer-support"),
      dividerAfter: true,
    },
    ...extraItems,
    {
      id: "logout",
      icon: "logout",
      label: "Logout",
      onPress: async () => {
        logout();
      },
    },
  ];

  return menuItems;
};
