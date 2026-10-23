import { useQuery } from "@tanstack/react-query";
import { getOrderStatus } from "@/api/fund";
import { scheduledProcessingText } from "@/utils/purchase-allocation";
import { View, StyleSheet } from "react-native";
import { Entypo } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";
import { ACCENT_COLORS } from "@/constants/theme";
import { MEMORY_CTA_COPY } from "@/constants/memory";

export default function PurchaseSuccess() {
  const router = useRouter();
  const { orderId, investmentType, bundleId } = useLocalSearchParams<{
    orderId?: string;
    investmentType?: string;
    bundleId?: string;
  }>();

  const isPurchase = investmentType === 'LUMPSUM' || investmentType === 'PREMADE';
  const { data: purchase } = useQuery({
    queryKey: ['purchaseStatus', orderId],
    queryFn: () => getOrderStatus(orderId!),
    enabled: Boolean(orderId && isPurchase),
    refetchInterval: query => query.state.data?.isAwaitingUnitsAllocation ? 15000 : false,
  });
  const waiting = isPurchase && !purchase?.isOrderSuccess;
  const hasFailure = purchase?.orders?.some(order => ['failed', 'cancelled', 'reversed'].includes(order.orderStatus));
  const canCaptureMemory = Boolean(orderId && investmentType);

  const handleCaptureMemory = () => {
    if (!canCaptureMemory) return;
    router.replace({
      pathname: "/(memories)/add-memory",
      params: {
        orderId: orderId as string,
        investmentType: investmentType as string,
        ...(bundleId ? { bundleId: bundleId as string } : {}),
      },
    });
  };

  const handleContinue = () => {
    router.dismissAll();
  };

  return (
    <View style={styles.container}>
      <VStack space="xl" style={styles.content}>
        <View style={styles.badge}>
          <Entypo name="check" size={48} color="white" />
        </View>

        <VStack space="sm" style={styles.textBlock}>
          <Text style={styles.title}>{waiting ? 'Payment successful' : MEMORY_CTA_COPY.SUCCESS_TITLE}</Text>
          <Text style={styles.subtitle}>{waiting ? hasFailure ? 'Some orders need attention. View your orders for details.' : 'Waiting for units allocation' : MEMORY_CTA_COPY.SUCCESS_SUBTITLE}</Text>
        </VStack>

        {waiting && !hasFailure && (
          <Text style={styles.hint}>{purchase?.orders?.length && purchase.orders.length > 1 && !purchase.scheduledOn
            ? 'View fund details in Pending Orders for scheduled processing dates.'
            : scheduledProcessingText(purchase?.scheduledOn)}</Text>
        )}
        {canCaptureMemory && (
          <Text style={styles.hint}>{MEMORY_CTA_COPY.CAPTURE_HINT}</Text>
        )}

        <VStack space="md" style={styles.actions}>
          {canCaptureMemory && (
            <Button size="lg" onPress={handleCaptureMemory}>
              <ButtonText>{MEMORY_CTA_COPY.CAPTURE_CTA}</ButtonText>
            </Button>
          )}
          <Button
            size="lg"
            variant={canCaptureMemory ? "outline" : "solid"}
            onPress={handleContinue}
          >
            <ButtonText>{MEMORY_CTA_COPY.CONTINUE_CTA}</ButtonText>
          </Button>
        </VStack>
      </VStack>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 24,
    justifyContent: "center",
  },
  content: {
    alignItems: "center",
  },
  badge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: ACCENT_COLORS.finhite_green,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  textBlock: {
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#475569",
    textAlign: "center",
  },
  hint: {
    fontSize: 14,
    color: "#64748b",
    textAlign: "center",
    paddingHorizontal: 12,
  },
  actions: {
    width: "100%",
    marginTop: 8,
  },
});
