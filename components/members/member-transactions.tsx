import React from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { RecentTransactions, TransactionRow } from "../transaction/transaction-status-list";


export function MemberTransactions() {
  // Example: Replace with actual member transactions from store or API
  const transactions = [
    { id: 1, title: "Salary Credit", status: "completed", date: new Date().toISOString(), amount: 16.0 },
    { id: 2, title: "Zomato", status: "failed", date: new Date(Date.now() - 86400000).toISOString(), amount: -32.0 },
    { id: 3, title: "Electricity Bill", status: "pending", date: new Date(Date.now() - 4 * 86400000).toISOString(), amount: -1200.0 },
  ] as TransactionRow[];

  const last7Days = transactions.filter(t => {
    const tDate = new Date(t.date as any);
    return (Date.now() - tDate.getTime()) < 7 * 24 * 60 * 60 * 1000;
  });

  const handleViewAll = () => {
    router.push("/(transaction)/list");
  };

  return (
    <View>
      <RecentTransactions last7Days={last7Days} onViewAll={handleViewAll} />
    </View>
  );
}

export default MemberTransactions;