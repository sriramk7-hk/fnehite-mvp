import React from 'react';
import { router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { MenuList } from '@/components/profile/menu-list';
import { useProfileMenu, type MenuItemType } from '@/data/profile-menu';
import { ScreenLayout } from '@/components/ui/screen-layout';
import { Switch } from '@/components/ui/switch';
import { useThemeMode } from '@/context/ThemeContext';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

export default function ProfileScreen() {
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
    <ScreenLayout>
      <VStack space="lg" className="pb-24">
        <HStack className="items-center gap-3 pt-2">
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <MaterialIcons name="arrow-back" size={26} color={theme.ink} />
          </Pressable>
          <Text className="text-2xl font-semibold">Settings</Text>
        </HStack>
        <MenuList items={menuItems} />
      </VStack>
    </ScreenLayout>
  );
}
