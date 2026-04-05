import { ScrollView, ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container"
import MemberFundAllocation from "@/components/members/member-funds-allocation";
import MemberTransaction from "@/components/members/member-transactions";
import MemberTotalAssets from "@/components/members/member-total-assets";
import MemberActions from "@/components/members/member-actions"
import { MemberGoalsList } from "@/components/goals/member-goals-list"
import { MemoryTimelinePreview } from "@/components/memories/memory-timeline-preview"
import constants from "@/constants/constants"
import { router } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { getHoldingsOfInvestor, holdingsKey } from "@/api/holdings"
import { useMembersStore } from "@/stores/membersStore"
import { transactionsKey, getTransactionsOfInvestor } from "@/api/transactions"
import { useTransactionsStore } from "@/stores/transactions";
import { MEMBER_PORTFOLIO_MENU_ITEMS, MEMBER_PORTFOLIO_PAGE_MENU } from "@/data/members";
import { useState } from "react";
import RecentOrders from "@/components/order/recent-orders";
import { useHoldingsStore } from "@/stores/transactions";
import { TransformHoldingsDataForOrders } from "@/utils/transactions/holdings";
import SIPRecentOrders from "@/components/sip/sip-recent-orders";
import { getSIPsForInvestor, fundKeys, getPendngOrdersForInvestor } from "@/api/fund";
import { useSIPOrdersStore, usePendingOrdersStore } from "@/stores/funds-store";
import ScrollButtonMenu from "@/components/ui/scroll-button-menu";
import { PendingOrders } from "@/components/order/pending-orders";
import { fetchInvestmentAccountReturns, reportKeys } from "@/api/reports";

export default function SelectPortfolio() {
  const [selectedMenu, setSelectedMenu] = useState(MEMBER_PORTFOLIO_MENU_ITEMS.HOLDINGS);

  const currentMember = useMembersStore((state: any) => state.currentMember);
  const updateCurrentMember = useMembersStore((state) => state.updateCurrentMember);
  const setTransactions = useTransactionsStore((state: any) => state.setTransactionsList);
  const setHoldings = useHoldingsStore((state: any) => state.setHoldingsList);
  const setSIPOrders = useSIPOrdersStore((state: any) => state.setCurrentOrders);
  const holdings = useHoldingsStore((state: any) => state.holdingsList);
  const setPendingOrders = usePendingOrdersStore((state: any) => state.setCurrentOrders)

  const { data: holdingsData, isLoading: isHoldingsLoading, isError: isHoldingsError, error: holdingsError } = useQuery({
    queryKey: holdingsKey.holdings,
    queryFn: () => getHoldingsOfInvestor(currentMember?.id)
  });

  const { data: transactionsData, isLoading: isTransactionsLoading, isError: isTransactionsError, error: transactionsError } = useQuery({
    queryKey: transactionsKey.transactions,
    queryFn: () => getTransactionsOfInvestor(currentMember?.id)
  });

  const { data: sipData, isLoading: isSIPLoading, error: sipError } = useQuery({
    queryKey: fundKeys.sipLists,
    queryFn: () => getSIPsForInvestor(currentMember?.id)
  })

  const { data: pendingOrders, isLoading: isPOrderLoading, error: pendingOrderError } = useQuery({
    queryKey: fundKeys.pendingOrders,
    queryFn: () => getPendngOrdersForInvestor(currentMember?.id)
  })

  const { data: investmentReturns, isLoading: isInvestmentReturnsLoading, error: investmentReturnsError } = useQuery({
    queryKey: reportKeys.investmentReturns(currentMember?.id),
    queryFn: () => fetchInvestmentAccountReturns(currentMember?.id)
  })

  // if (investmentReturns && investmentReturns.data && updateCurrentMember) {
  //   updateCurrentMember({
  //     currentValue: investmentReturns.data.currentValue,
  //     investedAmount: investmentReturns.data.investedAmount,
  //     change: investmentReturns.data.unrealizedGain,
  //     percentChange: investmentReturns.data.absoluteReturn,
  //     xirr: investmentReturns.data.xirr
  //   })
  // }

  if (pendingOrders && pendingOrders?.orders && setPendingOrders) {
    setPendingOrders(pendingOrders?.orders || [])
  }

  if (transactionsData && transactionsData?.transactions && setTransactions) {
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

  if (holdingsData && holdingsData?.holdings) {
    setHoldings(holdingsData.holdings)
  }

  if (sipData && sipData?.sipOrders) {
    setSIPOrders(sipData.sipOrders);
  }

  const handleNavigateInvestment = () => {
    router.push("/(investment)/select-fund")
  }

  const handleNavigateAddGoal = () => {
    router.push("/(goals)/member-goals-list")
  }

  const handleNavigateAddMemory = () => {
    router.push("/(memories)/add-memory")
  }

  const handleNavigateMemoriesTimeline = () => {
    router.push("/(memories)/memories-timeline")
  }

  const handleAction = (actionType: string) => {

    switch (actionType) {
      case constants.MEMBER_ACTIONS.ACTION_A:
        handleNavigateInvestment();
        break;
      case constants.MEMBER_ACTIONS.ACTION_B:

        break;
      case constants.MEMBER_ACTIONS.ACTION_C:
        handleNavigateAddMemory();
        break;
      case constants.MEMBER_ACTIONS.ACTION_D:
        handleNavigateAddGoal();
        break;
      default:
        break;
    }
  }

  const handleSelectMenu = (data: string) => {
    setSelectedMenu(data)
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
            <MemoryTimelinePreview onViewAll={handleNavigateMemoriesTimeline} onAddMemory={handleNavigateAddMemory} />
            <ScrollButtonMenu
              options={MEMBER_PORTFOLIO_PAGE_MENU || []}
              selectedValue={selectedMenu}
              onSelect={handleSelectMenu}
            />
            {selectedMenu === MEMBER_PORTFOLIO_MENU_ITEMS.ORDERS && <PendingOrders orders={pendingOrders?.orders || []} />}
            {selectedMenu === MEMBER_PORTFOLIO_MENU_ITEMS.HOLDINGS && <RecentOrders orders={TransformHoldingsDataForOrders(holdings || [])} />}
            {selectedMenu === MEMBER_PORTFOLIO_MENU_ITEMS.ACTIVE_SIP && <SIPRecentOrders sipOrders={sipData?.sipOrders || []} />}
            {selectedMenu === MEMBER_PORTFOLIO_MENU_ITEMS.TRANSACTIONS && <MemberTransaction />}
          </VStack>
        </MemberInfoBadgeContainer>
      </ScreenLayout>
    </ImageBackground>
  );
}