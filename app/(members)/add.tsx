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
import { GenderToggle } from "@/components/gender-toggle";
import { NativeDatePicker } from "@/components/native-date-picker";
import { Button, ButtonText } from "@/components/ui/button";
import SelectWithLink from '@/components/select-with-link';
import * as SELECTION from "@/constants/select";
import { isMinor } from "@/utils/date";
import { Text } from '@/components/ui/text';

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

  const { control, handleSubmit, reset, watch, setError, clearErrors, formState: { errors } } = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      mobileNumber: '',
      birthday: '',
      gender: '',
      pan: '',
      aadhaarLastFour: '',
      politicallyExposed: '',
      employmentStatus: '',
      occupation: '',
      wealthSource: '',
      annualIncome: '',
      nominee: {
        name: '',
        relationship: '',
        dateOfBirth: '',
        pan: '',
        guardianName: '',
        guardianPan: '',
      }
    }
  });

  const birthday = watch('birthday');
  const minor = isMinor(birthday);

  const [modalVisible, setModalVisible] = React.useState(false);
  const [modalMessage, setModalMessage] = React.useState('Submitting...');
  const [lastWasSuccess, setLastWasSuccess] = React.useState(false);

  async function onSubmit(data: any) {
    mutation.mutate(data);
  }

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_1} className="flex-1" resizeMode="cover">

      <ScrollView>
        <ScreenLayout className='pb-12'>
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
                      <ThemedInput placeholder="Aadhaar" size="xl" themed value={value} onChangeText={onChange} onBlur={onBlur} keyboardType="number-pad" maxLength={4} />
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
                      <VStack space="sm">
                        <NativeDatePicker
                          value={value}
                          onChange={(date) => {
                            const dateStr = date.toISOString();
                            if (isMinor(dateStr)) {
                              setError('birthday', {
                                type: 'manual',
                                message: 'Minors cannot be added as investors'
                              });
                            } else {
                              clearErrors('birthday');
                              onChange(dateStr);
                            }
                          }}
                        />
                        {errors.birthday && (
                          <Text className="text-red-500 font-bold text-sm">
                            {errors.birthday.message}
                          </Text>
                        )}
                      </VStack>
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

            {minor ? (
              <Surface className="p-6">
                <VStack space="lg">
                  <ThemedText type="subtitle" themed>Guardian Details (For Minor Member)</ThemedText>
                  <VStack space="lg" className="mt-4">
                    <VStack space="lg">
                      <ThemedText type="subtitleThin" themed>Guardian Name</ThemedText>
                      <Controller
                        control={control}
                        name="nominee.name"
                        render={({ field: { onChange, onBlur, value } }) => (
                          <ThemedInput placeholder="Guardian Name" size="xl" themed value={value} onChangeText={onChange} onBlur={onBlur} />
                        )}
                      />
                    </VStack>
                    <VStack space="lg">
                      <ThemedText type="subtitleThin" themed>Guardian PAN</ThemedText>
                      <Controller
                        control={control}
                        name="nominee.pan"
                        render={({ field: { onChange, onBlur, value } }) => (
                          <ThemedInput placeholder="Guardian PAN" size="xl" themed value={value} onChangeText={onChange} onBlur={onBlur} autoCapitalize="characters" />
                        )}
                      />
                    </VStack>
                    <VStack space="lg">
                      <ThemedText type="subtitleThin" themed>Guardian Relationship</ThemedText>
                      <Controller
                        control={control}
                        name="nominee.relationship"
                        render={({ field: { onChange, value } }) => (
                          <SelectWithLink options={SELECTION.RELATIONSHIP_OPTIONS} placeholder="Select Relationship" selectedValue={value} onValueChange={onChange} />
                        )}
                      />
                    </VStack>
                    <VStack space="lg">
                      <ThemedText type="subtitleThin" themed>Guardian Birthday 🎂</ThemedText>
                      <Controller
                        control={control}
                        name="nominee.dateOfBirth"
                        render={({ field: { onChange, value } }) => (
                          <NativeDatePicker
                            value={value}
                            onChange={(date) => onChange(date.toISOString())}
                          />
                        )}
                      />
                    </VStack>
                  </VStack>
                </VStack>
              </Surface>
            ) : (
              <VStack space="lg">
                <Surface className="p-6">
                  <VStack space="lg">
                    <ThemedText type="subtitle" themed>Financial Details</ThemedText>
                    <VStack space="lg" className="mt-4">
                      <VStack space="lg">
                        <ThemedText type="subtitleThin" themed>Email Address</ThemedText>
                        <Controller
                          control={control}
                          name="email"
                          render={({ field: { onChange, onBlur, value } }) => (
                            <ThemedInput placeholder="Email" size="xl" themed value={value} onChangeText={onChange} onBlur={onBlur} keyboardType="email-address" autoCapitalize="none" />
                          )}
                        />
                      </VStack>

                      <VStack space="lg">
                        <ThemedText type="subtitleThin" themed>Mobile Number</ThemedText>
                        <Controller
                          control={control}
                          name="mobileNumber"
                          render={({ field: { onChange, onBlur, value } }) => (
                            <ThemedInput placeholder="Mobile Number" size="xl" themed value={value} onChangeText={onChange} onBlur={onBlur} keyboardType="number-pad" maxLength={10} />
                          )}
                        />
                      </VStack>

                      <Controller
                        control={control}
                        name="employmentStatus"
                        render={({ field: { onChange, value } }) => (
                          <SelectWithLink options={SELECTION.EMPLOYMENT_STATUS_OPTIONS} placeholder="Employment Status" selectedValue={value} onValueChange={onChange} />
                        )}
                      />
                      <Controller
                        control={control}
                        name="occupation"
                        render={({ field: { onChange, value } }) => (
                          <SelectWithLink options={SELECTION.OCCUPATION_OPTIONS} placeholder="Occupation" selectedValue={value} onValueChange={onChange} />
                        )}
                      />
                      <Controller
                        control={control}
                        name="wealthSource"
                        render={({ field: { onChange, value } }) => (
                          <SelectWithLink options={SELECTION.WEALTH_SOURCE_OPTIONS} placeholder="Wealth Source" selectedValue={value} onValueChange={onChange} />
                        )}
                      />
                      <Controller
                        control={control}
                        name="annualIncome"
                        render={({ field: { onChange, value } }) => (
                          <SelectWithLink options={SELECTION.INCOME_SLAB_OPTIONS} placeholder="Annual Income" selectedValue={value} onValueChange={onChange} />
                        )}
                      />
                      <Controller
                        control={control}
                        name="politicallyExposed"
                        render={({ field: { onChange, value } }) => (
                          <SelectWithLink options={SELECTION.POLITICALLY_EXPOSED_OPTIONS} placeholder="Politically Exposed?" selectedValue={value} onValueChange={onChange} />
                        )}
                      />
                    </VStack>
                  </VStack>
                </Surface>
              </VStack>
            )}

            <Button
              onPress={handleSubmit(onSubmit)}
              isDisabled={!!errors.birthday}
            >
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
        </ScreenLayout>
      </ScrollView>
    </ImageBackground>
  );
}