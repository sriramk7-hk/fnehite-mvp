
import { HStack } from "@/components/ui/hstack";
import React from "react";
import { router } from "expo-router";
import { MemberTile } from "@/components/members/member-tile";
import { Member } from "@/data/members";
import { getMembers, memberKeys } from "@/api/member";
import { getInvestors, investorKeys } from "@/api/investors"
import { useQuery } from "@tanstack/react-query";
import { useMessage } from "@/context/MessageContext";
import { NoData } from "@/components/ui/no-data";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { ThemedText } from "../themed-text";
import { Surface } from "../ui/surface";
import { useMembersStore } from '@/stores';
import { ListSkeleton } from "@/components/ui/loader-skeleton";

export function MembersListComponent({ externalQuery }: { externalQuery?: any } = {}) {
  const { showMessage } = useMessage();

  const internalQuery = useQuery({
    queryKey: investorKeys.all,
    queryFn: getInvestors,
    enabled: !externalQuery,
  });

  const { data, isLoading, isError, error } = externalQuery ?? internalQuery;

  const members: Member[] = data?.investors || [];

  React.useEffect(() => {
    useMembersStore.getState().setMembersList(members);
  }, [members]);

  React.useEffect(() => {
    if (isError) {
      showMessage({ type: 'error', message: (error as any)?.message || 'Failed to load members' });
    }
  }, [isError, error]);

  const handleMemberPress = (m: Member) => {

    useMembersStore.getState().setCurrentMember(m);
    router.push(`/(portfolio)/member-investment`);
  };

  const handleAddInvestment = (m: Member) => {
    useMembersStore.getState().setCurrentMember(m);
    router.push(`/(investment)/select-fund`);
  }


  if (isLoading) {
    return <ListSkeleton />;
  }

  return (
    <VStack space={"md"}>
      {
        members.length === 0 && (<NoData message="No members found. Add a new member pressing the + button." />)
      }
      <VStack space={"md"}>
        {members?.map((member, index) => (
          <MemberTile
            key={index} {...member}
            onAddInvestmentPress={() => handleAddInvestment(member)}
            onPress={() => handleMemberPress(member)}
          />
        ))}
      </VStack>
    </VStack>
  );
}