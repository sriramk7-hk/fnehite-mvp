import { Surface } from "@/components/ui/surface";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Pressable } from "@/components/ui/pressable";
import { DEFAULT_PROFILE_IMAGE } from "@/constants/images";
import { InitialAvatar } from "../ui/InitialsAvatar";
import { ThemedText } from "../themed-text";
import { Button, ButtonText, ButtonIcon } from '@/components/ui/button';
import { LinearGradient } from 'expo-linear-gradient';
import { View, StyleSheet } from 'react-native';
import { Svg, Path } from 'react-native-svg';
import constants from "@/constants/constants"
import { Ionicons } from '@expo/vector-icons';
import { getR2PublicUrl } from "@/utils/upload";
import { formatWithCommas } from "@/utils/util";

interface MemberTileProps {
  id: string;
  name: string;
  profileImage?: string;
  age?: number;
  investedAmount?: string | number;
  isMember?: boolean;
  change?: number; // percent e.g. 2.4 or -0.8
  onPress: () => void;
  onAddInvestmentPress: () => void;
}

export const MemberTile = ({ name, profileImage, age, investedAmount = 0, change = 0, onPress, onAddInvestmentPress }: MemberTileProps) => {
  const positive = change >= 0;
  const changeText = `${positive ? '+' : ''}${change}%`;
  return (
    <Pressable onPress={onPress} className="flex-1">
      <Surface className="rounded-2xl overflow-hidden">
        <LinearGradient
          colors={[positive ? '#e6ffef' : '#fff1f2', '#ffffff']}
          start={[0, 0]}
          end={[1, 1]}
          style={styles.gradient}
        >
          <HStack className="justify-between items-start">
            <HStack className="items-center gap-3">
              {profileImage ? (
                <Image source={{ uri: getR2PublicUrl(profileImage) }} size="sm1" className="rounded-full" alt={name} />
              ) : (
                <InitialAvatar size={42} name={name || ""} />
              )}
              <VStack>
                <ThemedText type="subtitle" themed>{name}</ThemedText>
                {typeof age === 'number' && <Text className="text-xs text-typography-500">Age {age}</Text>}
              </VStack>
            </HStack>

            <VStack className="items-end">
              <Text className="text-2xl font-semibold">{constants.CURRENCY_SYMBOL} {formatWithCommas(investedAmount)}</Text>
            </VStack>
          </HStack>

          <VStack className="items-end">
            <HStack space="sm" className="items-center">
              <Text className="text-sm text-typography-500">Today:</Text>
              <Text className={`text-md ${positive ? 'text-success-600' : 'text-error-600'}`}>{positive ? '+' : '-'}{formatWithCommas(change)}</Text>
            </HStack>
          </VStack>

          <VStack className="items-end">
            <HStack className="mt-4" space="md">
              <Button variant="outline" size="sm" className="rounded-2xl" onPress={onAddInvestmentPress}>
                <ButtonText>Add Investment</ButtonText>
                <Ionicons name="add" size={18} color="#374151" />
              </Button>
              <Button variant="outline" size="sm" className="rounded-2xl" onPress={onPress}>
                <ButtonText>View Details</ButtonText>
                <Ionicons name="chevron-forward" size={18} color="#374151" />
              </Button>
            </HStack>
          </VStack>
        </LinearGradient>
      </Surface>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  gradient: {
    padding: 12,
  },
});