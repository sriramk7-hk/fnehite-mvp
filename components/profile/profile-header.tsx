import { Box } from "@/components/ui/box";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Surface } from "@/components/ui/surface";
import { HStack } from "@/components/ui/hstack";
import { InitialAvatar } from "@/components/ui/InitialsAvatar";

interface ProfileHeaderProps {
  name: string;
  avatarUrl?: string | undefined;
}

export const ProfileHeader = ({ name, avatarUrl }: ProfileHeaderProps) => {
  return (
    <Surface className="w-full">
      <VStack space="md" >
        <HStack className="flex-1 gap-5 items-center p-4 overflow-hidden">
          {avatarUrl ? (
            <Image
              source={{ uri: avatarUrl }}
              className="rounded-lg border border-gray-200 dark:border-gray-700"
              alt="Profile cover"
              size="lg"
            />
          ) : (
            <InitialAvatar size={65} name={name || ""} />
          )}
          <VStack>
            <Text className="text-2xl font-semibold text-ellipsis">{name}</Text>
            <Text className="text-base">Admin</Text>
          </VStack>
        </HStack>

      </VStack>
    </Surface>
  );
};