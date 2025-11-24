import { TouchableOpacity } from "react-native";
import { Text } from "@/components/ui/text";
import { useState } from "react";
import { HStack } from "../hstack";
import Ionicons from "@expo/vector-icons/build/Ionicons";
import { borderColor, backgroundActiveColorTouchableOpacity, backgroundDefaultColorTouchableOpacity } from '@/constants/theme';

interface TouchableOpacityLinkProps {
  text: string;
  onPress: () => void;
  className?: string;
}

export default function TouchableOpacityLink({
  text,
  onPress,
  className = "",
}: TouchableOpacityLinkProps) {
  const [pressed, setPressed] = useState(false);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={{
        backgroundColor: pressed ? backgroundActiveColorTouchableOpacity : backgroundDefaultColorTouchableOpacity,
        borderRadius: 8,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderWidth: 1,
        borderColor: borderColor,
      }}
      className={className}
    >
      <HStack className="justify-between">
        <Text size="lg">{text}</Text>
        <Ionicons name="arrow-forward" size={24} color="black" />
      </HStack>
    </TouchableOpacity>
  );
}