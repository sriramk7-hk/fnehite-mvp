import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ConfirmPayments } from "@/components/payments/confirm-payments";
import { useLocalSearchParams } from "expo-router";

export default function ConfirmPage() {
  const params = useLocalSearchParams();

  return (
    <ScreenLayout className="flex-1">
      <VStack space="xl">
        <ConfirmPayments orderId={typeof params.orderId === "string" ? params.orderId : ""} />
      </VStack>
    </ScreenLayout>
  );
}
