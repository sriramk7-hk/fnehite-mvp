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

interface MemberTileProps {
  _id: string;
  userName: string;
  role?: string;
  imageUrl?: string;
  age?: number;
  totalValue?: string | number;
  todayChange?: number; // percent e.g. 2.4 or -0.8
  onPress: () => void;
}

export const MemberTile = ({ userName, role = "member", imageUrl, age, totalValue = "0", todayChange = 0, onPress }: MemberTileProps) => {
  const positive = todayChange >= 0;
  const changeText = `${positive ? '+' : ''}${todayChange}%`;

  return (
    <Pressable onPress={onPress} className="flex-1">
      <Surface className="rounded-2xl overflow-hidden">
        <LinearGradient
          colors={[positive ? '#e6ffef' : '#fff1f2', '#ffffff']}
          start={[0,0]}
          end={[1,1]}
          style={styles.gradient}
        >
          <HStack className="justify-between items-start">
            <HStack className="items-center gap-3">
              {imageUrl ? (
                <Image source={{ uri: imageUrl }} size={72} className="rounded-full" alt={userName} />
              ) : (
                <InitialAvatar size={42} name={userName} />
              )}
              <VStack>
                <ThemedText type="subtitle" themed>{userName}</ThemedText>
                {typeof age === 'number' && <Text className="text-xs text-typography-500">Age {age}</Text>}
              </VStack>
            </HStack>

            <VStack className="items-end">
              <Text className="text-2xl font-semibold">{constants.CURRENCY_SYMBOL} {totalValue}</Text>
            </VStack>
          </HStack>

          <VStack className="items-end">
            <HStack space="sm" className="items-center">
              <Text className="text-sm text-typography-500">Today:</Text>
              <Text className={`text-md ${positive ? 'text-success-600' : 'text-error-600'}`}>{changeText}</Text>
            </HStack>
          </VStack>

          <VStack className="items-end">
            <HStack className="mt-4" space="md">
              <Button variant="outline" size="sm" className="rounded-2xl" onPress={onPress}>
                <ButtonText>View Details</ButtonText>
                <Ionicons name="chevron-forward" size={18} color="#374151" />
              </Button>
              <Button variant="themed" size="sm" className="rounded-2xl">
                <ButtonText>Gift Stock</ButtonText>
                <Ionicons name="chevron-forward" size={18} color="#fff" />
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