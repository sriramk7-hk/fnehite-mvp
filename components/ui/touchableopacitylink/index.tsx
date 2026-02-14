import { TouchableOpacity } from "react-native";
import { Text } from "@/components/ui/text";
import { useState } from "react";
import { HStack } from "@/components/ui/hstack";
import Ionicons from "@expo/vector-icons/build/Ionicons";
import { borderColor, backgroundActiveColorTouchableOpacity, backgroundDefaultColorTouchableOpacity } from '@/constants/theme';
import { VStack } from "@/components/ui/vstack";
import { ThemedText } from "@/components/themed-text";

interface TouchableOpacityLinkProps {
  text: string;
  onPress: () => void;
  className?: string;
  value?: string;
  selectable?: boolean;
}

export default function TouchableOpacityLink({
  text,
  onPress,
  className = "",
  value = "",
  selectable = false,
}: TouchableOpacityLinkProps) {
  const [pressed, setPressed] = useState(false);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      className={className}
    >
      {
        selectable ? (
          <HStack style={{
              justifyContent: "space-between",
              backgroundColor: pressed ? backgroundActiveColorTouchableOpacity : backgroundDefaultColorTouchableOpacity,
              paddingVertical: 16,
              paddingHorizontal: 16,
              borderWidth: 1,
              borderColor: borderColor,
              borderRadius: 14
            }}>
            <VStack>
              <ThemedText themed>{text}</ThemedText>
              {
                value && <ThemedText type="subtitle" themed>{value}</ThemedText>
              }
            </VStack>
            <Ionicons name="arrow-forward" size={24} color="black" />
          </HStack>
        ) : <HStack style={{
                justifyContent: "space-between",
                backgroundColor: pressed ? backgroundActiveColorTouchableOpacity : backgroundDefaultColorTouchableOpacity,
                paddingVertical: 12,
                paddingHorizontal: 16,
                borderWidth: 1,
                borderColor: borderColor,
                borderRadius: 8
              }}>
              <Text size="lg">{text}</Text>
              <Ionicons name="arrow-forward" size={24} color="black" />
            </HStack>
      }
    </TouchableOpacity>
  );
}