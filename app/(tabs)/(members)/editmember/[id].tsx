import { ScreenLayout } from "@/components/ui/screen-layout";
import MemberDetailsCard from "@/components/members/member-details-card";
import { useLocalSearchParams } from "expo-router";
import { Member } from "@/data/members";
import { getMemberById } from "@/api/member";
import { useMutation } from "@tanstack/react-query";
import { useMessage } from "@/context/MessageContext";
import { useEffect, useState } from "react";
import { Spinner } from "@/components/spinner";
import { ScrollView } from "react-native";
import { VStack } from "@/components/ui/vstack";
import RecurringDeposit from "@/components/members/recurring-deposit";
import MemberPortfolio from "@/components/members/member-portfolio";
import MemberTransaction from "@/components/members/member-transactions";
import PANCard from "@/components/members/pan-card";
import BankAccountCard from "@/components/members/bank-account-card";

export default function MemberDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { showMessage } = useMessage();
  const [member, setMember] = useState<Member>({} as Member);

  const fetchMemberMutation = useMutation({
    mutationFn: () => getMemberById(id as string),
    onSuccess: (data) => {
      setMember(data.member || {} as Member);
    },
    onError: (error) => {
      showMessage({ type: "error", message: error.message });
    }
  });

  useEffect(() => {
    fetchMemberMutation.mutate();
  }, []);

  if (fetchMemberMutation.isPending) {
    return (
      <Spinner />
    );
  }

  return (
    <ScrollView>
      <ScreenLayout>
          <VStack space="lg">
            <MemberDetailsCard member={member} />
            <PANCard />
            <BankAccountCard  />
            <RecurringDeposit />
            <MemberPortfolio />
            <MemberTransaction />
          </VStack>
      </ScreenLayout>
    </ScrollView>
  );
}