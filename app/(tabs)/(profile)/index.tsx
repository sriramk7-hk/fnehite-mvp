import { VStack } from "@/components/ui/vstack";
import { ProfileHeader } from "@/components/profile/profile-header";
import { MenuList } from "@/components/profile/menu-list";
import { useProfileMenu } from "@/data/profile-menu";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { useAuth } from "@/context/AuthContext";
import React from 'react';

export default function ProfileScreen() {
  const menuItems = useProfileMenu();
  const { user } = useAuth();

  return (
    <ScreenLayout navbarPage={true}>
      <VStack space="lg" className="pb-24">
        <ProfileHeader name={user?.userName || ""} />
        <MenuList items={menuItems} />
      </VStack>
    </ScreenLayout>
  );
}