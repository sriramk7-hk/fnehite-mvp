import { Box } from "@/components/ui/box";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Surface } from "@/components/ui/surface";
import { HStack } from "../ui/hstack";

interface ProfileHeaderProps {
  name: string;
  avatarUrl?: string | undefined;
}

let sampleImage = "https://static.vecteezy.com/system/resources/thumbnails/027/951/137/small_2x/stylish-spectacles-guy-3d-avatar-character-illustrations-png.png"

export const ProfileHeader = ({ name, avatarUrl = sampleImage }: ProfileHeaderProps) => {
  return (
    <Surface className="w-full">
      <VStack space="md" >
        <HStack className="flex-1 gap-5 items-center p-4 overflow-hidden">
          <Image
            source={{ uri: avatarUrl }}
            className="rounded-lg border border-gray-200 dark:border-gray-700"
            alt="Profile cover"
            size="lg"
          />
          <VStack>
            <Text className="text-2xl font-semibold text-ellipsis">{name}</Text>
            <Text className="text-base">Admin</Text>
          </VStack>
        </HStack>
        
      </VStack>
    </Surface>
  );
};