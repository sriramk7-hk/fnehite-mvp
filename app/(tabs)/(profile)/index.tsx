import { ScrollView } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ProfileHeader } from "@/components/profile/profile-header";
import { MenuList } from "@/components/profile/menu-list";
import { useProfileMenu } from "@/data/profile-menu";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { useAuth } from "@/context/AuthContext";

export default function ProfileScreen() {
  const menuItems = useProfileMenu();

  const { user } = useAuth();

  return (
    <ScrollView className="flex-1">
      <ScreenLayout>
        <VStack space="lg">
          <ProfileHeader name={user?.userName || ""} />
          <MenuList items={menuItems} />
        </VStack>
      </ScreenLayout>
    </ScrollView>
  );
}