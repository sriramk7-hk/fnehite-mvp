import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import AllOrders from "@/components/order/all-orders";
import { useHoldingsStore } from "@/stores/transactions";
import { TransformHoldingsDataForOrders } from "@/utils/transactions/holdings";
import { ThemedText } from "@/components/themed-text";

export default function OrdersList() {
  const holdings = useHoldingsStore((state: any) => state.holdingsList);

  return (
    <ScreenLayout className="flex-1">
      <VStack space="md">
        <ThemedText type="title" themed>All Orders</ThemedText>
        <AllOrders orders={TransformHoldingsDataForOrders(holdings || [])} />
      </VStack>
    </ScreenLayout>
  );
}
