import { Surface } from "@/components/ui/surface";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Pressable } from "@/components/ui/pressable";
import { DEFAULT_PROFILE_IMAGE } from "@/constants/images";
import { InitialAvatar } from "../ui/InitialsAvatar";
import { ThemedText } from "../themed-text";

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
        <VStack space="md" className="items-center">
          {
            imageUrl ?
              <Image
                source={{ uri: imageUrl }}
                size={"xl"}
                className="rounded-full"
                alt={userName}
              />
            : <InitialAvatar size={112} name={userName} />
          }
          <VStack className="items-center">
            <ThemedText type="defaultSemiBold" themed>
              {userName}
            </ThemedText>
            <ThemedText type="small" className="opacity-50">
              {role}
            </ThemedText>
          </VStack>
        </VStack>
      </Surface>
    </Pressable>
  );
};