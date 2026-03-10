import { ScreenLayout } from "@/components/ui/screen-layout";
import { ImageBackground, ScrollView } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { LinkBankAccount } from "@/components/bank-accounts/link-bank-account";
import { GRADIENT_BACKGROUND_1 } from "@/constants/images";


export default function LinkBankAccountScreen() {


  return (
    <ImageBackground source={GRADIENT_BACKGROUND_1} className="flex-1" resizeMode="cover">
        <ScrollView>
        <ScreenLayout>
            <VStack space="lg">
                <LinkBankAccount />
            </VStack>
        </ScreenLayout>
        </ScrollView>
    </ImageBackground>
  );
}