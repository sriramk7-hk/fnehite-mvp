import { ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import { ConfirmPayments } from "@/components/payments/confirm-payments";
import { useLocalSearchParams } from "expo-router";

export default function ConfirmPage() {
  const params = useLocalSearchParams();

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScreenLayout className="flex-1">
          <VStack space="xl" >
            <ConfirmPayments 
                investmentType={params.investmentType as string}
                orderId={params.orderId as string}
                transactionId={params.transactionId as string}
                bundleId={params.bundleId as string ?? null}
                isRetry={params.isRetry as string}
                amountProp={params.amount as string}
            />
          </VStack>
      </ScreenLayout>
    </ImageBackground>
  );
}