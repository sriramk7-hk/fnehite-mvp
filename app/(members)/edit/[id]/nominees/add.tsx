import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Check } from 'lucide-react-native';

import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { Input, InputField, InputSlot } from '@/components/ui/input';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import { BackHeader } from '@/components/ui/back-header';
import SelectWithLink from '@/components/select-with-link';
import { RELATIONSHIP_OPTIONS } from '@/constants/select';
import { editMember, memberKeys } from '@/api/member';
import { useMessage } from '@/context/MessageContext';
import { useMembersStore } from '@/stores/membersStore';
import { THEME_COLORS } from '@/constants/theme';

const ID_TYPE_OPTIONS = [
  { name: 'Aadhaar', value: 'aadhaar' },
  { name: 'PAN', value: 'pan' },
  { name: 'Passport', value: 'passport' },
  { name: 'Voter ID', value: 'voter_id' },
  { name: 'Driving License', value: 'driving_license' },
];

type FormValues = {
  name: string;
  relationship: string;
  email: string;
  mobileNumber: string;
  idType: string;
  addressSameAsSelf: boolean;
  isMinor: boolean;
  guardianName: string;
  guardianPan: string;
};

function Checkbox({ value, onValueChange, label }: { value: boolean; onValueChange: (v: boolean) => void; label: string }) {
  return (
    <Pressable onPress={() => onValueChange(!value)} style={styles.checkboxRow}>
      <View style={[styles.checkbox, value && styles.checkboxChecked]}>
        {value ? <Check size={14} color="#fff" /> : null}
      </View>
      <Text style={styles.checkboxLabel}>{label}</Text>
    </Pressable>
  );
}

function FieldLabel({ children }: { children: string }) {
  return <Text style={styles.fieldLabel}>{children}</Text>;
}

export default function AddNomineeScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const memberId = id as string;
  const { showMessage } = useMessage();
  const queryClient = useQueryClient();
  const currentMember = useMembersStore((s) => s.currentMember);

  const { control, handleSubmit, watch } = useForm<FormValues>({
    defaultValues: {
      name: '',
      relationship: '',
      email: '',
      mobileNumber: '',
      idType: '',
      addressSameAsSelf: true,
      isMinor: false,
      guardianName: '',
      guardianPan: '',
    },
  });

  const isMinor = watch('isMinor');

  const mutation = useMutation({
    mutationFn: (data: any) => editMember(memberId, { nominee: data }),
    onSuccess: () => {
      showMessage({ message: 'Nominee added successfully', type: 'success' });
      queryClient.invalidateQueries({ queryKey: memberKeys.all });
      router.back();
    },
    onError: (error: any) => {
      showMessage({ message: error.message || 'Failed to add nominee', type: 'error' });
    },
  });

  const onSubmit = (data: FormValues) => {
    if (!data.name.trim() || !data.relationship) {
      showMessage({ message: "Nominee name and relation are required", type: 'error' });
      return;
    }
    mutation.mutate({
      name: data.name.trim(),
      relationship: data.relationship,
      email: data.email.trim(),
      mobileNumber: data.mobileNumber.trim(),
      idType: data.idType,
      addressSameAsSelf: data.addressSameAsSelf,
      isMinor: data.isMinor,
      ...(data.isMinor ? { guardianName: data.guardianName, guardianPan: data.guardianPan } : {}),
    });
  };

  return (
    <ScreenLayout className="pb-24">
      <VStack space="lg">
        <BackHeader title="Add Nominee" />

        <VStack space="xs">
          <Heading size="xl" style={styles.title}>Enter nominee details</Heading>
          <Text style={styles.subtitle}>You can add up to 3 nominees</Text>
        </VStack>

        <VStack space="md">
          <VStack space="xs">
            <FieldLabel>Nominee's name</FieldLabel>
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input variant="outline" size="lg" className="bg-white">
                  <InputField
                    placeholder="Enter nominee's full name"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                  />
                </Input>
              )}
            />
          </VStack>

          <VStack space="xs">
            <FieldLabel>Nominee is your</FieldLabel>
            <View style={styles.selectShell}>
              <Controller
                control={control}
                name="relationship"
                render={({ field: { onChange, value } }) => (
                  <SelectWithLink
                    options={RELATIONSHIP_OPTIONS}
                    placeholder="Select relation"
                    selectedValue={value}
                    onValueChange={onChange}
                  />
                )}
              />
            </View>
          </VStack>

          <VStack space="xs">
            <FieldLabel>Nominee's email ID</FieldLabel>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input variant="outline" size="lg" className="bg-white">
                  <InputField
                    placeholder="Enter nominee's email ID"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </Input>
              )}
            />
          </VStack>

          <VStack space="xs">
            <FieldLabel>Nominee's mobile no.</FieldLabel>
            <Controller
              control={control}
              name="mobileNumber"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input variant="outline" size="lg" className="bg-white">
                  <InputSlot className="pl-3">
                    <Text style={styles.prefix}>+91</Text>
                  </InputSlot>
                  <InputField
                    placeholder="Enter nominee's mobile no."
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    keyboardType="phone-pad"
                    maxLength={10}
                  />
                </Input>
              )}
            />
          </VStack>

          <VStack space="xs">
            <FieldLabel>Nominee's identity proof</FieldLabel>
            <View style={styles.selectShell}>
              <Controller
                control={control}
                name="idType"
                render={({ field: { onChange, value } }) => (
                  <SelectWithLink
                    options={ID_TYPE_OPTIONS}
                    placeholder="Select ID type"
                    selectedValue={value}
                    onValueChange={onChange}
                  />
                )}
              />
            </View>
          </VStack>

          <VStack space="sm" className="mt-2">
            <Controller
              control={control}
              name="addressSameAsSelf"
              render={({ field: { onChange, value } }) => (
                <Checkbox
                  value={value}
                  onValueChange={onChange}
                  label="Nominee's address is same as my own"
                />
              )}
            />
            <Controller
              control={control}
              name="isMinor"
              render={({ field: { onChange, value } }) => (
                <Checkbox
                  value={value}
                  onValueChange={onChange}
                  label="Nominee's age is less than 18 yrs"
                />
              )}
            />
          </VStack>

          {isMinor ? (
            <VStack space="md" className="mt-2 pt-3 border-t border-slate-100">
              <VStack space="xs">
                <FieldLabel>Guardian's name</FieldLabel>
                <Controller
                  control={control}
                  name="guardianName"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input variant="outline" size="lg" className="bg-white">
                      <InputField
                        placeholder="Enter guardian's full name"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                      />
                    </Input>
                  )}
                />
              </VStack>
              <VStack space="xs">
                <FieldLabel>Guardian's PAN</FieldLabel>
                <Controller
                  control={control}
                  name="guardianPan"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input variant="outline" size="lg" className="bg-white">
                      <InputField
                        placeholder="Enter guardian's PAN"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        autoCapitalize="characters"
                        maxLength={10}
                      />
                    </Input>
                  )}
                />
              </VStack>
            </VStack>
          ) : null}

          <Button
            onPress={handleSubmit(onSubmit)}
            isDisabled={mutation.isPending}
            className="mt-4 rounded-2xl h-14"
            style={{ backgroundColor: THEME_COLORS[500] }}
          >
            {mutation.isPending && <ButtonSpinner color="#fff" />}
            <ButtonText className="text-white font-bold text-lg">Continue</ButtonText>
          </Button>
        </VStack>
      </VStack>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  title: { color: '#0f172a', fontWeight: '800' },
  subtitle: { color: '#94a3b8', fontSize: 13 },
  fieldLabel: {
    fontSize: 13,
    color: '#0f172a',
    fontWeight: '700',
    marginBottom: 4,
  },
  prefix: {
    fontSize: 14,
    color: '#0f172a',
    fontWeight: '700',
  },
  selectShell: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: THEME_COLORS[500],
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: THEME_COLORS[500],
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#0f172a',
    fontWeight: '600',
  },
});
