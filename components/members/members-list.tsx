
import { HStack } from "@/components/ui/hstack";
import React from "react";
import { router } from "expo-router";
import { MemberTile } from "@/components/members/member-tile";
import { Member } from "@/data/members";
import { getMembers, memberKeys } from "@/api/member";
import { useQuery } from "@tanstack/react-query";
import { useMessage } from "@/context/MessageContext";
import { NoData } from "@/components/ui/no-data";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Spinner } from "@/components/spinner";
import { ThemedText } from "../themed-text";
import { Surface } from "../ui/surface";

export function MembersListComponent() {
  const { showMessage } = useMessage();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: memberKeys.all,
    queryFn: getMembers
  });

  const members: Member[] = data?.members || [];

  React.useEffect(() => {
    if (isError) {
      showMessage({ type: 'error', message: (error as any)?.message || 'Failed to load members' });
    }
  }, [isError, error]);

  const handleMemberPress = (id: string) => {
    router.push(`/(investment)/member-investment`);
  };
  

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <VStack space={"md"}>
        <ThemedText themed type="subtitle">Members</ThemedText>
        {
            members.length === 0 && (<NoData message="No members found. Add a new member pressing the + button." />)
        }
        <HStack className="flex-wrap -mx-2">
        {members?.map((member, index) => (
            <HStack key={index} className="w-1/2">
              <MemberTile
                  {...member}
                  onPress={() => handleMemberPress(member._id)}
              />
            </HStack>
        ))}
        </HStack>
    </VStack>
  );
}