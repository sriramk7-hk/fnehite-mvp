import React from 'react';
import { ScreenLayout } from "@/components/ui/screen-layout";
import { Surface } from "@/components/ui/surface";
import { router } from "expo-router";
import { ScrollView } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { useMutation } from "@tanstack/react-query";
import { addMember } from "@/api/member";
import { useMessage } from "@/context/MessageContext";
import { useForm, Controller } from 'react-hook-form';
import SuccessModal from '@/components/ui/success-modal';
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

  const mutation = useMutation({
    mutationFn: addMember,
    onSuccess: () => {
      setModalVisible(true);
      setModalMessage('Member added successfully!');
      setLastWasSuccess(true);
      showMessage({ type: 'success', message: 'Member added successfully!' });
      reset();
    },
    onError: (error: any) => {
      setModalMessage(error?.message || 'Failed to add member');
      setLastWasSuccess(false);
      showMessage({ type: 'error', message: error?.message || 'Failed to add member' });
    },
  });

  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      birthday: '',
      gender: '',
      pan: '',
      aadhaarLastFour: '',
    }
  });

  const [modalVisible, setModalVisible] = React.useState(false);
  const [modalMessage, setModalMessage] = React.useState('Submitting...');
  const [lastWasSuccess, setLastWasSuccess] = React.useState(false);

  async function onSubmit(data: any) {

    console.log("Form Data Submitted:", data);
    mutation.mutate(data);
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
                  <Controller
                    control={control}
                    name="firstName"
                    render={({ field: { onChange, onBlur, value } }) => (
                      <ThemedInput className="w-1/2" placeholder="First Name" size="xl" themed value={value} onChangeText={onChange} onBlur={onBlur} />
                    )}
                  />
                  <Controller
                    control={control}
                    name="lastName"
                    render={({ field: { onChange, onBlur, value } }) => (
                      <ThemedInput className="w-1/2" placeholder="Last Name" size="xl" themed value={value} onChangeText={onChange} onBlur={onBlur} />
                    )}
                  />
                </HStack>
                <VStack className="mt-4" space="lg">
                    <ThemedText type="subtitleThin" themed>PAN</ThemedText>
                    <Controller
                      control={control}
                      name="pan"
                      render={({ field: { onChange, onBlur, value } }) => (
                        <ThemedInput placeholder="PAN" size="xl" themed value={value} onChangeText={onChange} onBlur={onBlur} />
                      )}
                    />
                </VStack>

                <VStack className="mt-4" space="lg">
                    <ThemedText type="subtitleThin" themed>Last Four Digit Of Aadhaar</ThemedText>
                    <Controller
                      control={control}
                      name="aadhaarLastFour"
                      render={({ field: { onChange, onBlur, value } }) => (
                        <ThemedInput placeholder="Aadhaar" size="xl" themed value={value} onChangeText={onChange} onBlur={onBlur} />
                      )}
                    />
                </VStack>
              </VStack>
            </Surface>

            <Surface className="p-6">
                <VStack space="lg">
                  <VStack space="lg">
                    <ThemedText type="subtitleThin" themed>Birthday 🎂</ThemedText>
                    <Controller
                      control={control}
                      name="birthday"
                      render={({ field: { onChange, value } }) => (
                        <DateScrollPicker className="px-4" minYear={1950} visibleItemCount={2} maxYear={new Date().getFullYear()} initialDate={value ? new Date(value) : undefined} onDateSelected={(iso) => onChange(iso)} />
                      )}
                    />
                  </VStack>
                  <VStack space="lg">
                    <ThemedText type="subtitleThin" themed>Gender</ThemedText>
                    <Controller
                      control={control}
                      name="gender"
                      render={({ field: { onChange, value } }) => (
                        <GenderToggle size="md" value={value} onChange={(g) => onChange(g)} />
                      )}
                    />
                  </VStack>

                  
                </VStack>
            </Surface>

            <Button onPress={handleSubmit(onSubmit)}>
              <ButtonText>Submit</ButtonText>
            </Button>

            <SuccessModal
              visible={modalVisible}
              loading={mutation.isPending}
              message={modalMessage}
              onDismiss={() => {
                setModalVisible(false);
                if (lastWasSuccess) router.back();
              }}
            />
          </VStack>
        </ScrollView>
      </ScreenLayout>
    </ImageBackground>
  );
}