import { ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import AllOrders from "@/components/order/all-orders";
import { useHoldingsStore } from "@/stores/transactions";
import { TransformHoldingsDataForOrders } from "@/utils/transactions/holdings";
import { ThemedText } from "@/components/themed-text";

export default function ConfirmPage() {

  const holdings = useHoldingsStore((state: any) => state.holdingsList);

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScreenLayout className="flex-1">
          <VStack space="md" >
            <ThemedText type="title" themed>All Orders</ThemedText>
            <AllOrders orders={TransformHoldingsDataForOrders(holdings || [])} />
          </VStack>
      </ScreenLayout>
    </ImageBackground>
  );
}