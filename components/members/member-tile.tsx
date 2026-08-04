import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Pressable } from "@/components/ui/pressable";
import { InitialAvatar } from "../ui/InitialsAvatar";
import { View, StyleSheet } from 'react-native';
import constants from "@/constants/constants";
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { getR2PublicUrl } from "@/utils/upload";
import { formatWithCommas } from "@/utils/util";
import { useCartStore } from "@/stores/cart-store";
import { CART_COPY } from "@/constants/cart";
import { useFinhiteTheme } from "@/hooks/use-finhite-theme";
import { WHITE } from "@/constants/theme";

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
  const theme = useFinhiteTheme();
  const positive = change >= 0;
  const changeColor = positive ? theme.greenSoft : theme.dangerSoft;
  const cartCount = useCartStore((s) => (s.investorId === id ? s.items.length : 0));

  const CARD_COLORS = [theme.primary, theme.coral, theme.gold, theme.green];
  const backgroundColor = CARD_COLORS[index % CARD_COLORS.length];

  return (
    <Pressable onPress={onPress} className="flex-1">
      <View style={[styles.card, { backgroundColor }]}>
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
              <View style={[styles.headPill, { borderColor: 'rgba(255,255,255,0.5)' }]}>
                <Text style={[styles.headPillText, { color: WHITE }]}>HEAD</Text>
              </View>
            )}
          </HStack>

          <VStack space="xs">
            <Text style={[styles.nameText, { color: WHITE }]} numberOfLines={1}>{name}</Text>
            {cartCount > 0 && (
              <HStack space="xs" style={styles.cartChip}>
                <MaterialCommunityIcons name="cart" size={11} color={WHITE} />
                <Text style={[styles.cartChipText, { color: WHITE }]}>
                  {cartCount} {CART_COPY.MEMBER_CART_CHIP}
                </Text>
              </HStack>
            )}
          </VStack>

          <VStack space="xs">
            <Text style={[styles.amountText, { color: WHITE }]}>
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

          <Pressable
            onPress={onPress}
            style={[styles.viewButton, { backgroundColor: 'rgba(0,0,0,0.2)' }]}
          >
            <Text style={[styles.viewButtonText, { color: WHITE }]}>View ›</Text>
          </Pressable>
        </VStack>
      </View>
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
  },
  headPillText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  nameText: {
    fontSize: 15,
    fontWeight: '700',
  },
  amountText: {
    fontSize: 20,
    fontWeight: '700',
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  viewButton: {
    marginTop: 4,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  viewButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  cartChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
  },
  cartChipText: {
    fontSize: 10,
    fontWeight: '700',
  },
});
