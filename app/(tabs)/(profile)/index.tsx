import { ScrollView } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ProfileHeader } from "@/components/profile/profile-header";
import { MenuList } from "@/components/profile/menu-list";
import { useProfileMenu } from "@/data/profile-menu";
import { ScreenLayout } from "@/components/ui/screen-layout";

export default function ProfileScreen() {
  const menuItems = useProfileMenu();

  return (
    <ScrollView className="flex-1">
      <ScreenLayout>
        <VStack space="lg">
          <ProfileHeader name="SIVA" />
          <MenuList items={menuItems} />
        </VStack>
      </ScreenLayout>
    </ScrollView>
  );
}