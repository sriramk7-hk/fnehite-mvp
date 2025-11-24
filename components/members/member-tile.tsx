import { Surface } from "@/components/ui/surface";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Pressable } from "@/components/ui/pressable";
import { DEFAULT_PROFILE_IMAGE } from "@/constants/images";
import { InitialAvatar } from "../ui/InitialsAvatar";

interface MemberTileProps {
  _id: string;
  userName: string;
  role?: string;
  imageUrl?: string;
  onPress: () => void;
}

export const MemberTile = ({ userName, role = "member", imageUrl, onPress }: MemberTileProps) => {
  return (
    <Pressable onPress={onPress} className="flex-1 m-2">
      <Surface className="p-4">
        <VStack space="sm" className="items-center">
          {
            imageUrl ?
              <Image
                source={{ uri: imageUrl }}
                className="w-20 h-20 rounded-full"
                alt={userName}
              />
            : <InitialAvatar size={65} name={userName} />
          }
          <Text className="font-semibold text-center">
            {userName}
          </Text>
          <Text className="text-sm">
            {role}
          </Text>
        </VStack>
      </Surface>
    </Pressable>
  );
};