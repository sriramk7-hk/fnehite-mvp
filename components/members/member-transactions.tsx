import React from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { RecentTransactions, TransactionRow } from "../transaction/transaction-status-list";
import { useTransactionsStore } from "@/stores/transactions";

export function MemberTransactions() {
  const transactions = useTransactionsStore((state: any) => state.transactionsList) as TransactionRow[];
  
  const last7Days = transactions.filter(t => {
    const tDate = new Date(t.date as any);
    return (Date.now() - tDate.getTime()) < 7 * 24 * 60 * 60 * 1000;
  });

  const handleViewAll = () => {
    router.push("/(transaction)/list");
  };

  console.log("Member Transactions - last 7 days:", last7Days); // debug log

  return (
    <View>
      <RecentTransactions last7Days={last7Days} onViewAll={handleViewAll} />
    </View>
  );
}

export default MemberTransactions;