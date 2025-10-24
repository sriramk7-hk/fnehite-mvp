import { router } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import { Alert } from "react-native";
import { IconSymbolName } from "@/components/ui/icon-symbol";

export interface MenuItemType {
  id: string;
  icon: IconSymbolName;
  label: string;
  onPress: () => Promise<void> | void;
  dividerAfter?: boolean;
}

export const useProfileMenu = () => {
  const { logout } = useAuth();
  
  const handleNavigation = (screen: string) => {
    Alert.alert("Navigation", `Navigating to ${screen} screen`);
    // TODO: Implement actual navigation once screens are created
  };
  
  const menuItems: MenuItemType[] = [
    {
      id: "account",
      icon: "person.2.badge.gearshape",
      label: "Account",
      onPress: () => handleNavigation("Account"),
    },
    {
      id: "logout",
      icon: "backward.fill",
      label: "Logout",
      onPress: async () => {
        logout()
      },
    },
  ];

  return menuItems;
};