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

export default function MemberDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { showMessage } = useMessage();
  
  const currentMember = useMembersStore((state) => state.currentMember);

  let isPanVerified = currentMember?.isPanVerified;
  let bankAccounts = currentMember?.banks || [];

  const unverifiedBank = bankAccounts.find((bank) => !bank.isVerified);
  const isBankVerified = unverifiedBank ? false : true;


  useEffect(() => {
    
  }, []);


  return (
    <ScrollView>
      <ScreenLayout>
          <VStack space="lg">
            <MemberDetailsCard member={currentMember} />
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