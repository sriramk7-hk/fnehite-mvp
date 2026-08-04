import { StyleSheet, View, TouchableOpacity, ScrollView } from "react-native";
import { Text } from "@/components/ui/text";
import { ThemedText } from "@/components/themed-text";
import { VStack } from "@/components/ui/vstack";
import { Image } from "@/components/ui/image";
import { DEFAULT_PROFILE_IMAGE } from "@/constants/images"
import { THEME_COLORS, backgroundDefaultColorTouchableOpacity } from "@/constants/theme";
import { InitialAvatar } from "@/components/ui/InitialsAvatar";
import constants from "@/constants/constants";
import { useMembersStore } from '@/stores';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';
import { HStack } from "@/components/ui/hstack"
import { useRouter } from 'expo-router';
import { getR2PublicUrl } from "@/utils/upload";

export const MemberInfoBageContainer = ({ noEdit }: { noEdit?: Boolean }) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const currentMember = useMembersStore((state) => state.currentMember);

  const handleNavigateBack = () => {
    router.back();
  }

  const handlNavigateEditMember = () => {
    router.push(`/(members)/edit/${currentMember?.id}`)
  }

  let isEdit = !noEdit

  return (
    <View
      className="flex-row items-center justify-between bg-white/90 px-4 py-3 rounded-2xl shadow-xl border border-gray-100 backdrop-blur-md"
      style={{
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        minHeight: 60,
      }}
    >
      {/* LEFT: Back Icon */}

      <TouchableOpacity className="p-2 -ml-2" onPress={() => handleNavigateBack()}>
        <Ionicons name="chevron-back" size={24} color="#374151" />
      </TouchableOpacity>

      {/* CENTER: Avatar & Name */}
      <HStack space="sm" className="items-center flex-1 justify-center">
        {
          currentMember?.profileImage ?
            <Image
              source={{ uri: getR2PublicUrl(currentMember?.profileImage) }}
              size="none"
              style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#e5e7eb' }}
              alt={currentMember?.name || 'Member'}
            />
            : <InitialAvatar size={32} name={currentMember?.name || ""} />
        }
        <View>
          <Text className="text-xl font-bold" numberOfLines={1}>
            {currentMember?.name || "Investor"}
          </Text>
        </View>
      </HStack>

      {/* RIGHT: Edit Icon */}
      {
        isEdit ?
          <TouchableOpacity className="p-2 -mr-2" onPress={() => handlNavigateEditMember()}>
            <MaterialCommunityIcons name="pencil-outline" size={22} color="#3b82f6" />
          </TouchableOpacity>
          : <View className="w-8" />
      }
    </View>
  );
};

export default MemberInfoBageContainer;