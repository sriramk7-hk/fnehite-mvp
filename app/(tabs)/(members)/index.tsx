import { ScreenLayout } from "@/components/ui/screen-layout";
import { ScrollView } from "react-native";
import { HStack } from "@/components/ui/hstack";
import { Fab, FabIcon } from "@/components/ui/fab";
import { useEffect, useState } from "react";
import { router } from "expo-router";
import { MemberTile } from "@/components/members/member-tile";
import { Member } from "@/data/members";
import { AddIcon } from "@/components/ui/icon";
import { getMembers } from "@/api/member";
import { useMutation } from "@tanstack/react-query";
import { useMessage } from "@/context/MessageContext";
import { NoData } from "@/components/ui/no-data";
import { Heading } from "@/components/ui/heading";
import { VStack } from "@/components/ui/vstack";
import { Spinner } from "@/components/spinner";

export default function MembersScreen() {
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

  const handleAddMember = () => {
    router.push("/addmember");
  };

  const handleMemberPress = (id: string) => {
    router.push(`/editmember/${id}`);
  };
  

  if (fetchMembersMutation.isPending) {
    return (
      <Spinner />
    );
  }

  return (
    <ScreenLayout>
      <ScrollView className="h-full">
        <VStack space={"md"}>
          <Heading size={"3xl"}>Members</Heading>
          {
            members.length === 0 && (<NoData message="No members found. Add a new member pressing the + button." />)
          }
          <HStack className="flex-wrap -mx-2">
            {members?.map((member, index) => (
              <HStack key={index} className="w-1/2 mb-2">
                <MemberTile
                  {...member}
                  onPress={() => handleMemberPress(member._id)}
                />
              </HStack>
            ))}
          </HStack>
        </VStack>
      </ScrollView>
      <Fab onPress={handleAddMember} size="xl" placement="bottom right">
        <FabIcon as={AddIcon} />
      </Fab>
    </ScreenLayout>
  );
}