import { TouchableOpacity, StyleSheet } from "react-native";
import { Text } from "@/components/ui/text";
import { useState } from "react";
import { HStack } from "@/components/ui/hstack";
import Ionicons from "@expo/vector-icons/build/Ionicons";
import { borderColor, backgroundActiveColorTouchableOpacity, backgroundDefaultColorTouchableOpacity } from '@/constants/theme';
import { VStack } from "@/components/ui/vstack";
import { ThemedText } from "@/components/themed-text";

interface TouchableOpacityLinkProps {
  text: string;
  onPress: () => void | undefined;
  className?: string;
  value?: string;
  selectable?: boolean;
  badge?: boolean;
}

export default function TouchableOpacityLink({
  text,
  onPress,
  className = "",
  value = "",
  selectable = false,
  badge = false
}: TouchableOpacityLinkProps) {
  const [pressed, setPressed] = useState(false);

  let backgroundActiveStyle = { backgroundColor: pressed ? backgroundActiveColorTouchableOpacity : backgroundDefaultColorTouchableOpacity }

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      className={className}
    >
      {
        badge ? (
          <HStack style={[styles.badge]}>
            <Text size="md">{text}</Text>
            <Ionicons name="chevron-forward" size={20} color="black" />
          </HStack>
        ) : selectable ? (
          <HStack style={[styles.selectable, backgroundActiveStyle]}>
            <VStack>
              <ThemedText themed>{text}</ThemedText>
              {
                value && <ThemedText type="subtitle" themed>{value}</ThemedText>
              }
            </VStack>
            <Ionicons name="chevron-forward" size={24} color="black" />
          </HStack>
        ) : <HStack style={[styles.default, backgroundActiveStyle]}>
              <Text size="lg">{text}</Text>
              <Ionicons name="chevron-forward" size={24} color="black" />
            </HStack>
      }
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  default: {
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: borderColor,
    borderRadius: 8,
    gap: 5
  },
  selectable: {
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: borderColor,
    borderRadius: 14,
    gap: 5
  },
  badge: {
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 24,
    gap: 5
  }
})