import { ScreenLayout } from "@/components/ui/screen-layout";
import MemberDetailsCard from "@/components/members/member-details-card";
import { useLocalSearchParams } from "expo-router";
import { useMessage } from "@/context/MessageContext";
import { useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { VStack } from "@/components/ui/vstack";
import PANCard from "@/components/members/pan-card";
import BankAccountsList from "@/components/bank-accounts/bank-accounts-list";
import { FormSkeleton } from "@/components/ui/loader-skeleton";
import { useMembersStore } from "@/stores/membersStore";

export default function MemberDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { showMessage } = useMessage();
  
  const currentMember = useMembersStore((state) => state.currentMember) || {};


  useEffect(() => {
    
  }, []);


  return (
    <ScrollView>
      <ScreenLayout>
          <VStack space="lg">
            <MemberDetailsCard member={currentMember} />
            <PANCard />
            <BankAccountsList />
          </VStack>
      </ScreenLayout>
    </ScrollView>
  );
}