import { ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import { ThemedText } from "@/components/themed-text";
import { AllPendingOrders } from "@/components/order/all-orders";
import { usePendingOrdersStore } from "@/stores/funds-store";

export default function OrdersList() {

  let orders = usePendingOrdersStore((state: any) => state.currentOrders)

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScreenLayout className="flex-1">
          <VStack space="md" >
            <ThemedText type="title" themed>All Pending Orders</ThemedText>
            <AllPendingOrders orders={orders} />
          </VStack>
      </ScreenLayout>
    </ImageBackground>
  );
}