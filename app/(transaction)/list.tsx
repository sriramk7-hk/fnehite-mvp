import { ScrollView, ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ThemedText } from "@/components/themed-text";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import TransactionStatusTabs from '@/components/transaction/transaction-status-tabs';
import { useTransactionsStore } from "@/stores/transactions";

export default function SelectPortfolio() {

  const handleTransactionPressed = () => {
    return;
  }

  const transactions = useTransactionsStore((state: any) => state.transactionsList);

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScrollView className="flex-1">
          <VStack space="lg">
            <ScreenLayout>
              <ThemedText type="title" themed>Transactions List</ThemedText>
              <VStack className="mt-4">
                <TransactionStatusTabs
                    items={transactions}
                    onPress={handleTransactionPressed}
                  />
              </VStack>
            </ScreenLayout>
          </VStack>
      </ScrollView>
    </ImageBackground>
  );
}