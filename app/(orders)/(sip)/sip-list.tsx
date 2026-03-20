import { ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import { ThemedText } from "@/components/themed-text";
import { useSIPOrdersStore } from "@/stores/funds-store";
import SIPAllOrders from "@/components/sip/sip-all-orders";

export default function SipLists() {

  const sipLists = useSIPOrdersStore((state: any) => state.currentOrders);

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScreenLayout className="flex-1">
          <VStack space="md" >
            <ThemedText type="title" themed>All SIPs</ThemedText>
            <SIPAllOrders sipOrders={sipLists || []} />
          </VStack>
      </ScreenLayout>
    </ImageBackground>
  );
}