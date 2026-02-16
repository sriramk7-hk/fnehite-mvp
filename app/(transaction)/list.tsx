import { ScrollView, ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ThemedText } from "@/components/themed-text";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import TransactionStatusTabs from '@/components/transaction/transaction-status-tabs';

export default function SelectPortfolio() {

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScrollView className="flex-1">
          <VStack space="lg">
            <ScreenLayout>
              <ThemedText type="title" themed>Transactions List</ThemedText>
              <VStack className="mt-4">
                <TransactionStatusTabs
                    items={[
                      { id: 1, title: 'SIP - Bluechip', subtitle: 'Monthly SIP', amount: 1500, date: '2026-02-01', status: 'completed' },
                      { id: 2, title: 'Mutual Fund - Growth', subtitle: 'Lump-sum', amount: 2000, date: '2026-02-12', status: 'pending' },
                      { id: 3, title: 'SIP - Smallcap', subtitle: 'Monthly SIP', amount: 500, date: '2026-01-28', status: 'failed' },
                    ]}
                    onPress={(t) => console.log('pressed tx', t)}
                  />
              </VStack>
            </ScreenLayout>
          </VStack>
      </ScrollView>
    </ImageBackground>
  );
}