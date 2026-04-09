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
import { PreVerification } from "@/components/pre-verification/pre-verification";
import MandatesList from "@/components/mandates/list-mandates";
import { AddressForm } from "@/components/members/add-address";
import ContactManagement from "@/components/members/contact-management";
import { useQuery } from "@tanstack/react-query";
import { investorKeys, fetchInvestorProfileCompletionStatus } from "@/api/investors";
import { ProfileCompletionBanner } from "@/components/members/profile-completion-banner";

export default function MemberDetailsScreen() {
  const { id } = useLocalSearchParams();
  const investorId = id as string;
  const { showMessage } = useMessage();

  const currentMember = useMembersStore((state) => state.currentMember);

  let isPanVerified = currentMember?.isPanVerified;
  let bankAccounts = currentMember?.banks || [];

  const unverifiedBank = bankAccounts.find((bank) => !bank.isVerified);
  const isBankVerified = unverifiedBank ? false : true;

  const { data: investorProfileCompletionStatus } = useQuery({
    queryKey: investorKeys.investorCompletionStatus(),
    queryFn: () => fetchInvestorProfileCompletionStatus(investorId),
    enabled: !!investorId,
  });

  const completion = investorProfileCompletionStatus?.completion;
  const percentage = completion?.percentage || 0;
  const missingFields = completion?.missingFields || [];


  useEffect(() => {

  }, []);


  return (
    <ScrollView>
      <ScreenLayout>
        <VStack space="lg">
          <ProfileCompletionBanner percentage={percentage} missingFields={missingFields} />
          <MemberDetailsCard member={currentMember} />
          <ContactManagement member={currentMember} />
          <AddressForm isExist={!!currentMember?.address} address={currentMember?.address} investorProfileId={currentMember?.id || ""} />
          {
            !isPanVerified || !isBankVerified ?
              <PreVerification
                isPanVerified={isPanVerified}
                isBankVerified={isBankVerified}
                bankAccounts={bankAccounts}
                unverifiedBank={unverifiedBank}
              />
              : null
          }
          <PANCard />
          <BankAccountsList />
          <MandatesList />

        </VStack>
      </ScreenLayout>
    </ScrollView>
  );
}