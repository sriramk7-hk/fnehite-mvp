import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getHoldingsOfInvestor, holdingsKey } from '@/api/holdings';
import { getTransactionsOfInvestor, transactionsKey } from '@/api/transactions';
import { fundKeys, getPendngOrdersForInvestor, getSIPsForInvestor } from '@/api/fund';
import { useMembersStore } from '@/stores/membersStore';
import { useHoldingsStore, useTransactionsStore } from '@/stores/transactions';
import { usePendingOrdersStore, useSIPOrdersStore } from '@/stores/funds-store';

export function useMemberPortfolioData() {
  const currentMember = useMembersStore((state) => state.currentMember);
  const memberId = currentMember?.id || '';

  const setTransactions = useTransactionsStore((state: any) => state.setTransactionsList);
  const setHoldings = useHoldingsStore((state: any) => state.setHoldingsList);
  const setSIPOrders = useSIPOrdersStore((state: any) => state.setCurrentOrders);
  const setPendingOrders = usePendingOrdersStore((state: any) => state.setCurrentOrders);

  const holdingsQuery = useQuery({
    queryKey: [...holdingsKey.holdings, memberId],
    queryFn: () => getHoldingsOfInvestor(memberId),
    enabled: !!memberId,
  });
  const { data: holdingsData, isLoading: isHoldingsLoading } = holdingsQuery;

  const transactionsQuery = useQuery({
    queryKey: [...transactionsKey.transactions, memberId],
    queryFn: () => getTransactionsOfInvestor(memberId),
    enabled: !!memberId,
  });
  const { data: transactionsData } = transactionsQuery;

  const sipQuery = useQuery({
    queryKey: [...fundKeys.sipLists, memberId],
    queryFn: () => getSIPsForInvestor(memberId),
    enabled: !!memberId,
  });
  const { data: sipData } = sipQuery;

  const pendingOrdersQuery = useQuery({
    queryKey: [...fundKeys.pendingOrders, memberId],
    queryFn: () => getPendngOrdersForInvestor(memberId),
    enabled: !!memberId,
  });
  const { data: pendingOrdersData } = pendingOrdersQuery;

  const refetch = async () => {
    if (!memberId) return;
    await Promise.all([
      holdingsQuery.refetch(),
      transactionsQuery.refetch(),
      sipQuery.refetch(),
      pendingOrdersQuery.refetch(),
    ]);
  };

  useEffect(() => {
    if (pendingOrdersData?.orders) setPendingOrders(pendingOrdersData.orders);
  }, [pendingOrdersData, setPendingOrders]);

  useEffect(() => {
    if (!transactionsData?.transactions) return;
    setTransactions(
      transactionsData.transactions.map((tx: any, idx: number) => ({
        id: idx + 1,
        title: tx.fund || 'Unknown Fund',
        subtitle: `${tx.orderType} | ${tx.paymentMethod}`,
        amount: tx.amount || 0,
        date: tx.date,
        status: tx.status,
        isBuy: tx.isBuy,
      })),
    );
  }, [transactionsData, setTransactions]);

  useEffect(() => {
    if (holdingsData?.holdings) setHoldings(holdingsData.holdings);
  }, [holdingsData, setHoldings]);

  useEffect(() => {
    if (sipData?.sipOrders) setSIPOrders(sipData.sipOrders);
  }, [sipData, setSIPOrders]);

  const transactions = useTransactionsStore((state: any) => state.transactionsList) || [];

  return {
    holdings: holdingsData?.holdings || [],
    isHoldingsLoading,
    pendingOrders: pendingOrdersData?.orders || [],
    sipOrders: sipData?.sipOrders || [],
    transactions,
    refetch,
  };
}
