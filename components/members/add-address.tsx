import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { Select, SelectItem, SelectTrigger, SelectInput, SelectContent, SelectPortal, SelectBackdrop } from '@/components/ui/select';
import { Input, InputField } from '@/components/ui/input';
import { Button, ButtonText } from '@/components/ui/button';
import { useMessage } from '@/context/MessageContext';
import { useMembersStore } from '@/stores/membersStore';
import { getCountries, getStates } from '@/api/master-data';
import { addAddress } from '@/api/investors';
import { useMutation } from '@tanstack/react-query';
import { VStack } from '@/components/ui/vstack';
import { ThemedText } from '@/components/themed-text';
import { Surface } from '@/components/ui/surface';
import { ADDRESS_NATURE } from '@/constants/menu';

interface AddressFormProps {
  isExist: boolean;
  address?: any;
  investorProfileId: string;
}

const screenHeight = Dimensions.get('window').height;
const selectWindowHeight = screenHeight * 0.8;

export const AddressForm: React.FC<AddressFormProps> = ({ isExist, address, investorProfileId }) => {
  const { showMessage } = useMessage();
  const updateCurrentMember = useMembersStore((state: any) => state.updateCurrentMember);
  const [countries, setCountries] = useState<any[]>([]);
  const [states, setStates] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      const payload = {
        addressLine1: data.addressLine1,
        addressLine2: data.addressLine2,
        city: data.city,
        state: data.state,
        country: data.country,
        countryCode: data.countryCode,
        postalCode: data.postalCode,
        natureOfAddress: data.natureOfAddress,
      };
      return await addAddress(investorProfileId, payload);
    },
    onSuccess: (res: any) => {
      showMessage({ type: 'success', message: 'Address created successfully!' });
      updateCurrentMember((prev: any) => ({ ...prev, address: {
        addressLine1: res.addressLine1,
        addressLine2: res.addressLine2,
        city: res.city,
        state: res.state,
        country: res.country,
        countryCode: res.countryCode,
        postalCode: res.postalCode,
        natureOfAddress: res.natureOfAddress,
      } })); // Update the member's address in the store    
      reset();
      setLoading(false);
    },
    onError: (err: any) => {
      showMessage({ type: 'error', message: err?.message || 'Failed to create address' });
      setLoading(false);
    },
  });

  const { control, handleSubmit, reset, setValue, getValues } = useForm({
    defaultValues: {
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      country: '',
      countryCode: '',
      postalCode: '',
      natureOfAddress: '',
    },
  });


  console.log("Address Form Errors:", getValues());

  useEffect(() => {
    getCountries().then((res) => setCountries(res?.countries || res)).catch(() => setCountries([]));
    getStates().then((res) => setStates(res?.states || res)).catch(() => setStates([]));
    if (address) {
      reset(address);
    }
  }, [address, reset]);

  if (isExist && address) {
    return (
      <Surface style={styles.card}>
        <ThemedText type="subtitle">Address Details</ThemedText>
        <VStack space="sm">
          <ThemedText>Line 1: {address.addressLine1}</ThemedText>
          {address.addressLine2 ? <ThemedText>Line 2: {address.addressLine2}</ThemedText> : null}
          <ThemedText>City: {address.city}</ThemedText>
          <ThemedText>State: {address.state}</ThemedText>
          <ThemedText>Country: {address.country}</ThemedText>
          <ThemedText>Country Code: {address.countryCode}</ThemedText>
          <ThemedText>Postal Code: {address.postalCode}</ThemedText>
          {address.natureOfAddress ? <ThemedText>Nature: {address.natureOfAddress}</ThemedText> : null}
        </VStack>
      </Surface>
    );
  }

  const onSubmit = (data: any) => {
    setLoading(true);
    mutation.mutate(data);
  };

  const handleAddressSubmit = () => {
    onSubmit(getValues());
  };

  return (
    <Surface style={styles.card}>
      <VStack space="xl">
        <ThemedText type="subtitle">Add Address</ThemedText>
        <VStack space="md">
            <Controller
            control={control}
            name="addressLine1"
            rules={{ required: 'Address Line 1 is required' }}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
                <Input>
                <InputField placeholder="Address Line 1" value={value} onChangeText={onChange} />
                </Input>
            )}
            />
            <Controller
            control={control}
            name="addressLine2"
            render={({ field: { onChange, value } }) => (
                <Input>
                <InputField placeholder="Address Line 2" value={value} onChangeText={onChange} />
                </Input>
            )}
            />
            <Controller
            control={control}
            name="city"
            rules={{ required: 'City is required' }}
            render={({ field: { onChange, value } }) => (
                <Input>
                <InputField placeholder="City" value={value} onChangeText={onChange} />
                </Input>
            )}
            />
            <Controller
            control={control}
            name="state"
            rules={{ required: 'State is required' }}
            render={({ field: { onChange, value } }) => (
                <Select selectedValue={value} onValueChange={onChange} placeholder="Select State">
                    <SelectTrigger className={`border rounded px-3 py-2 text-base`}>
                        <SelectInput placeholder="Select State" />
                    </SelectTrigger>
                    <SelectPortal>
                        <SelectBackdrop />
                        <SelectContent style={styles.selectStyle}>
                            <ScrollView>
                                {states.map((s: any) => (
                                    <SelectItem key={s.name} label={s.name} value={s.name} />
                                ))}
                            </ScrollView>
                        </SelectContent>
                    </SelectPortal>
                
                </Select>
            )}
            />
            <Controller
            control={control}
            name="country"
            rules={{ required: 'Country is required' }}
            render={({ field: { onChange, value } }) => (
              <Select
                selectedValue={value}
                onValueChange={(selected) => {
                    onChange(selected);
                    // Find the selected country and set countryCode
                    const found = countries.find((c: any) => c.name === selected);
                    if (found && found.ansiCode) {
                        setValue('countryCode', found.ansiCode);
                    }
                }}
                placeholder="Select Country"
              >
                <SelectTrigger className={`border rounded px-3 py-2 text-base`}>
                  <SelectInput placeholder="Select Country" />
                </SelectTrigger>
                <SelectPortal>
                  <SelectBackdrop />
                  <SelectContent style={styles.selectStyle}>
                    <ScrollView>
                      {countries.map((c: any) => (
                        <SelectItem key={c.name} label={c.name} value={c.name} />
                      ))}
                    </ScrollView>
                  </SelectContent>
                </SelectPortal>
              </Select>
            )}
            />
            <Controller
            control={control}
            name="countryCode"
            rules={{ required: 'Country Code is required' }}
            render={({ field: { onChange, value } }) => (
                <Input>
                    <InputField readOnly placeholder="Country Code" value={value} onChangeText={onChange} />
                </Input>
            )}
            />
            <Controller
            control={control}
            name="postalCode"
            rules={{ required: 'Postal Code is required' }}
            render={({ field: { onChange, value } }) => (
                <Input>
                <InputField placeholder="Postal Code" value={value} onChangeText={onChange} />
                </Input>
            )}
            />
            <Controller
            control={control}
            name="natureOfAddress"
            render={({ field: { onChange, value } }) => (
                <Select selectedValue={value} onValueChange={onChange} placeholder="Nature of Address">
                    <SelectTrigger className={`border rounded px-3 py-2 text-base`}>
                        <SelectInput placeholder="Nature of Address" />
                    </SelectTrigger>
                    <SelectPortal>
                        <SelectBackdrop />
                        <SelectContent>
                            {ADDRESS_NATURE.map((a: any) => (
                                <SelectItem key={a.value} label={a.name} value={a.value} />
                            ))}
                        </SelectContent>
                    </SelectPortal>
                </Select>
            )}
            />
            <Button onPress={() => handleAddressSubmit()} disabled={loading}>
            <ButtonText>{loading ? 'Saving...' : 'Save Address'}</ButtonText>
            </Button>
        </VStack>
      </VStack>
    </Surface>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
  },
  selectStyle:{ maxHeight: selectWindowHeight, overflowY: 'scroll', width: '100%' },
});