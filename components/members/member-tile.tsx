import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Pressable } from "@/components/ui/pressable";
import { InitialAvatar } from "../ui/InitialsAvatar";
import { LinearGradient } from 'expo-linear-gradient';
import { View, StyleSheet } from 'react-native';
import constants from "@/constants/constants"
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { getR2PublicUrl } from "@/utils/upload";
import { formatWithCommas } from "@/utils/util";
import { useCartStore } from "@/stores/cart-store";
import { CART_COPY } from "@/constants/cart";

interface MemberTileProps {
  id: string;
  name: string;
  profileImage?: string;
  age?: number;
  investedAmount?: string | number;
  isMember?: boolean;
  change?: number;
  percentChange?: number;
  index?: number;
  onPress: () => void;
  onAddInvestmentPress?: () => void;
}

const CARD_GRADIENTS: [string, string][] = [
  ['#4A78B8', '#2A4A78'], // navy
  ['#3FBFB8', '#1E7A76'], // teal
  ['#7A6BC4', '#463A80'], // purple
  ['#4FA398', '#2A6862'], // forest teal
];

export const MemberTile = ({
  id,
  name,
  profileImage,
  investedAmount = 0,
  change = 0,
  isMember,
  index = 0,
  onPress,
}: MemberTileProps) => {
  const positive = change >= 0;
  const changeColor = positive ? '#7BE0A8' : '#FF8B8B';
  const cartCount = useCartStore((s) => (s.investorId === id ? s.items.length : 0));
  const gradient = CARD_GRADIENTS[index % CARD_GRADIENTS.length];

  return (
    <Pressable onPress={onPress} className="flex-1">
      <LinearGradient
        colors={gradient}
        start={[0, 0]}
        end={[1, 1]}
        style={styles.card}
      >
        <VStack space="md">
          <HStack className="justify-between items-center">
            {profileImage ? (
              <Image
                source={{ uri: getR2PublicUrl(profileImage) }}
                size="sm1"
                className="rounded-full"
                alt={name}
              />
            ) : (
              <InitialAvatar size={38} name={name || ""} />
            )}
            {!isMember && (
              <View style={styles.headPill}>
                <Text style={styles.headPillText}>HEAD</Text>
              </View>
            )}
          </HStack>

          <VStack space="xs">
            <Text style={styles.nameText} numberOfLines={1}>{name}</Text>
            {cartCount > 0 && (
              <HStack space="xs" style={styles.cartChip}>
                <MaterialCommunityIcons name="cart" size={11} color="#c7d2fe" />
                <Text style={styles.cartChipText}>
                  {cartCount} {CART_COPY.MEMBER_CART_CHIP}
                </Text>
              </HStack>
            )}
          </VStack>

          <VStack space="xs">
            <Text style={styles.amountText}>
              {constants.CURRENCY_SYMBOL}{formatWithCommas(investedAmount)}
            </Text>
            <HStack space="xs" className="items-center">
              <Ionicons
                name={positive ? 'caret-up' : 'caret-down'}
                size={11}
                color={changeColor}
              />
              <Text style={[styles.changeText, { color: changeColor }]}>
                {constants.CURRENCY_SYMBOL}{formatWithCommas(Math.abs(Number(change)))} today
              </Text>
            </HStack>
          </VStack>

          <Pressable onPress={onPress} style={styles.viewButton}>
            <Text style={styles.viewButtonText}>View ›</Text>
          </Pressable>
        </VStack>
      </LinearGradient>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderRadius: 12,
    overflow: 'hidden',
  },
  headPill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(123, 224, 168, 0.5)',
  },
  headPillText: {
    color: '#7BE0A8',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  nameText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  amountText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  viewButton: {
    marginTop: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  viewButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
  cartChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
  },
  cartChipText: {
    color: '#c7d2fe',
    fontSize: 10,
    fontWeight: '700',
  },
});
