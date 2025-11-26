
import { HStack } from "@/components/ui/hstack";
import { useEffect, useState } from "react";
import { router } from "expo-router";
import { MemberTile } from "@/components/members/member-tile";
import { Member } from "@/data/members";
import { getMembers } from "@/api/member";
import { useMutation } from "@tanstack/react-query";
import { useMessage } from "@/context/MessageContext";
import { NoData } from "@/components/ui/no-data";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Spinner } from "@/components/spinner";
import { ThemedText } from "../themed-text";
import { Surface } from "../ui/surface";

export function MembersListComponent() {
  const [members, setMembers] = useState<Member[]>([]);
  const { showMessage } = useMessage();
  
  const fetchMembersMutation = useMutation({
    mutationFn: getMembers,
    onSuccess: (data) => {
      console.log("Fetched members:", data);
      setMembers(data.members || []);
    },
    onError: (error) => {
      showMessage({ type: "error", message: error.message });
    }
  });

  useEffect(() => {
    fetchMembersMutation.mutate();
  }, []);

  const handleMemberPress = (id: string) => {
    router.push(`/editmember/${id}`);
  };
  

  if (fetchMembersMutation.isPending) {
    return (
      <Spinner />
    );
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