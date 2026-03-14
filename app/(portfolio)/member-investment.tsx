import { ScrollView, ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ThemedText } from "@/components/themed-text";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container"
import MemberFundAllocation from "@/components/members/member-funds-allocation";
import MemberTransaction from "@/components/members/member-transactions";
import MemberTotalAssets from "@/components/members/member-total-assets";
import MemberActions from "@/components/members/member-actions"
import { MemberGoalsList } from "@/components/goals/member-goals-list"
import constants from "@/constants/constants"
import { router } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { getHoldingsOfInvestor, holdingsKey } from "@/api/holdings"
import { useMembersStore } from "@/stores/membersStore"
import { transactionsKey, getTransactionsOfInvestor } from "@/api/transactions"
import { useTransactionsStore } from "@/stores/transactions";

export default function SelectPortfolio() {

  const currentMember = useMembersStore((state: any) => state.currentMember);
  const setTransactions = useTransactionsStore((state: any) => state.setTransactionsList);

  const { data: holdingsData, isLoading: isHoldingsLoading, isError: isHoldingsError, error: holdingsError } = useQuery({
		queryKey: holdingsKey.holdings,
		queryFn: () => getHoldingsOfInvestor(currentMember?.id)
	});

  const { data: transactionsData, isLoading: isTransactionsLoading, isError: isTransactionsError, error: transactionsError } = useQuery({
    queryKey: transactionsKey.transactions,
    queryFn: () => getTransactionsOfInvestor(currentMember?.id)
  });


  [
    { id: 1, title: "Mutual Fund A", status: "completed", date: new Date().toISOString(), amount: 16.0 },
    { id: 2, title: "Goal", status: "failed", date: new Date(Date.now() - 86400000).toISOString(), amount: -32.0 },
    { id: 3, title: "SIP", status: "pending", date: new Date(Date.now() - 4 * 86400000).toISOString(), amount: -1200.0 },
  ]
  if (transactionsData && transactionsData?.transactions) {
    setTransactions(transactionsData.transactions.map((tx: any, idx: number) => ({
      id: idx + 1,
      title: tx.fund || "Unknown Fund",
      subtitle: `${tx.orderType} | ${tx.paymentMethod}`,
      amount: tx.amount || 0,
      date: tx.date,
      status: tx.status,
      isBuy: tx.isBuy
    })));
  }

  const handleNavigateInvestment = () => {
    router.push("/(investment)/select-fund")
  }

  const handleNavigateAddGoal = () => {
    router.push("/(goals)/add-member-goals")
  }

  const handleAction = (actionType: string) => {

    switch (actionType) {
      case constants.MEMBER_ACTIONS.ACTION_A:
        handleNavigateInvestment();
        break;
      case constants.MEMBER_ACTIONS.ACTION_B:
        
        break;
      case constants.MEMBER_ACTIONS.ACTION_C:

        break;
      case constants.MEMBER_ACTIONS.ACTION_D:
        handleNavigateAddGoal();
        break;
      default:
        break;
    }
  }

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScreenLayout className="flex-1">
        <MemberInfoBadgeContainer>
          <VStack space="xl" >
            <MemberTotalAssets />
            <VStack space="4xl">
              <MemberActions onAction={handleAction} />
              {
                holdingsData?.holdings.length > 0 && <MemberFundAllocation allocations={holdingsData?.holdings} isLoading={isHoldingsLoading} />
              }
            </VStack>
            <MemberGoalsList />
            <MemberTransaction />
          </VStack>
        </MemberInfoBadgeContainer>
      </ScreenLayout>
    </ImageBackground>
  );
}