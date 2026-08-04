import { VStack } from "@/components/ui/vstack";
import { ProfileHeader } from "@/components/profile/profile-header";
import { MenuList } from "@/components/profile/menu-list";
import { useProfileMenu, type MenuItemType } from "@/data/profile-menu";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { useAuth } from "@/context/AuthContext";
import { Switch } from "@/components/ui/switch";
import { useThemeMode } from "@/context/ThemeContext";
import { useFinhiteTheme } from "@/hooks/use-finhite-theme";
import React from 'react';

export default function ProfileScreen() {
  const { user } = useAuth();
  const { resolved, setMode } = useThemeMode();
  const theme = useFinhiteTheme();

  const appearanceItem: MenuItemType = {
    id: 'appearance',
    icon: 'dark-mode',
    label: 'Dark mode',
    onPress: () => {},
    dividerAfter: true,
    right: (
      <Switch
        value={resolved === 'dark'}
        onValueChange={(v: boolean) => setMode(v ? 'dark' : 'light')}
        trackColor={{ true: theme.primary, false: theme.line }}
        thumbColor={theme.surface}
      />
    ),
  };

  const menuItems = useProfileMenu([appearanceItem]);

  return (
    <ScreenLayout navbarPage={true}>
      <VStack space="lg" className="pb-24">
        <ProfileHeader name={user?.userName || ""} />
        <MenuList items={menuItems} />
      </VStack>
    </ScreenLayout>
  );
}
