import { ScreenLayout } from "@/components/ui/screen-layout";
import { Surface } from "@/components/ui/surface";
import { router } from "expo-router";
import { ScrollView } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { useMutation } from "@tanstack/react-query";
import { addMember } from "@/api/member";
import { useMessage } from "@/context/MessageContext";
import { ImageBackground } from "react-native";
import { GRADIENT_BACKGROUND_1 } from "@/constants/images";
import { ThemedText } from "@/components/themed-text";
import { HStack } from "@/components/ui/hstack";
import { ThemedInput } from "@/components/themed-input";
import DateScrollPicker from "@/components/date-scroll-picker";
import { GenderToggle } from "@/components/gender-toggle";
import { Button, ButtonText } from "@/components/ui/button";

export default function AddMemberScreen() {
  const { showMessage } = useMessage();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: addMember,
    onSuccess: () => {
      showMessage({ type: "success", message: "Member added successfully!" });
      router.back();
    },
    onError: (error) => {
      showMessage({ type: "error", message: error.message });
    },
  });

  async function handleSubmit(data: any) {
    await mutateAsync(data);
  }

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_1} className="flex-1" resizeMode="cover">
      <ScreenLayout navbarPage={true}>
        <ScrollView>
          <VStack space="lg">
            <ThemedText type="title" themed>Add Member</ThemedText>
            <Surface className="p-6">
              <VStack space="xl">
                <HStack space="sm">
                    <ThemedInput className="w-1/2" placeholder="First Name" size="xl" themed />
                    <ThemedInput className="w-1/2" placeholder="Last Name" size="xl" themed />    
                </HStack>
                <VStack space="lg">
                    <ThemedText type="subtitleThin" themed>Birthday 🎂</ThemedText>
                    <DateScrollPicker className="px-4" minYear={1950} visibleItemCount={2} maxYear={new Date().getFullYear()} />
                </VStack>
                <VStack space="lg">
                    <ThemedText type="subtitleThin" themed>Gender</ThemedText>
                    <GenderToggle size="md" />
                </VStack>
              </VStack>
            </Surface>

            <Surface className="p-6">
                <VStack space="lg">
                  <ThemedText type="subtitle" themed>Identification</ThemedText>

                  <VStack className="mt-4" space="lg">
                      <ThemedText type="subtitleThin" themed>PAN</ThemedText>
                      <ThemedInput placeholder="PAN" size="xl" themed />
                  </VStack>

                  <VStack className="mt-4" space="lg">
                      <ThemedText type="subtitleThin" themed>Last Four Digit Of Aadhaar</ThemedText>
                      <ThemedInput placeholder="Aadhaar" size="xl" themed />
                  </VStack>
                </VStack>
            </Surface>

            <Button>
              <ButtonText>Submit</ButtonText>
            </Button>
          </VStack>
        </ScrollView>
      </ScreenLayout>
    </ImageBackground>
  );
}