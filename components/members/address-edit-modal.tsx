import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import {
  Modal, ModalBackdrop, ModalContent, ModalHeader,
  ModalCloseButton, ModalBody, ModalFooter,
} from '@/components/ui/modal';
import { Heading } from '@/components/ui/heading';
import { Icon, CloseIcon } from '@/components/ui/icon';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import { VStack } from '@/components/ui/vstack';

import { AddressFields, isAddressFieldsValid, type AddressFieldValues } from '@/components/auth/registration/address-fields';
import { addAddress, deleteAddress, investorKeys } from '@/api/investors';
import { memberKeys } from '@/api/member';
import { useMessage } from '@/context/MessageContext';
import { useMembersStore } from '@/stores/membersStore';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

type FormValues = { address: AddressFieldValues };

export function AddressEditModal({ isOpen, onClose }: Props) {
  const currentMember = useMembersStore((s) => s.currentMember);
  const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);
  const { showMessage } = useMessage();
  const queryClient = useQueryClient();

  const existing = currentMember?.address ?? null;

  const { control, reset, getValues, setValue, watch } = useForm<FormValues>({
    mode: 'onChange',
    defaultValues: {
      address: {
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        country: '',
        countryCode: '',
        postalCode: '',
        natureOfAddress: '',
      },
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        address: {
          addressLine1: existing?.addressLine1 ?? '',
          addressLine2: existing?.addressLine2 ?? '',
          city: existing?.city ?? '',
          state: existing?.state ?? '',
          country: existing?.country ?? '',
          countryCode: existing?.countryCode ?? '',
          postalCode: existing?.postalCode ?? '',
          natureOfAddress: existing?.natureOfAddress ?? '',
        },
      });
    }
  }, [isOpen, existing, reset]);

  const watched = watch('address');
  const canSave = isAddressFieldsValid(watched);

  const mutation = useMutation({
    mutationFn: async (values: AddressFieldValues) => {
      if (!currentMember?.id) throw new Error('No member selected');

      const created = await addAddress(currentMember.id, {
        ...values,
        isPrimary: true,
      });

      // If we had a previous address, delete it so we keep a single record.
      // Server-side create sets the new one as primary and demotes the old,
      // so folio defaults are already pointed at the new address before deletion.
      if (existing?.id) {
        try {
          await deleteAddress(existing.id as any, currentMember.id);
        } catch {
          // best-effort — the new primary is already active
        }
      }

      return created?.address;
    },
    onSuccess: (created) => {
      const next = created
        ? {
            id: created._id ?? created.id,
            addressLine1: created.addressLine1,
            addressLine2: created.addressLine2,
            city: created.city,
            state: created.state,
            country: created.country,
            countryCode: created.countryCode,
            postalCode: created.postalCode,
            natureOfAddress: created.natureOfAddress,
            isPrimary: true,
          }
        : { ...getValues().address, isPrimary: true };
      updateCurrentMember({ address: next as any });
      queryClient.invalidateQueries({ queryKey: memberKeys.all });
      queryClient.invalidateQueries({ queryKey: investorKeys.investorCompletionStatus() });
      showMessage({ type: 'success', message: existing ? 'Address updated' : 'Address added' });
      onClose();
    },
    onError: (err: any) => {
      showMessage({ type: 'error', message: err?.message || 'Failed to save address' });
    },
  });

  const handleSave = () => {
    const v = getValues().address;
    if (!isAddressFieldsValid(v)) return;
    mutation.mutate(v);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalBackdrop />
      <ModalContent className="p-4">
        <ModalHeader>
          <Heading size="lg">{existing ? 'Edit Address' : 'Add Address'}</Heading>
          <ModalCloseButton>
            <Icon as={CloseIcon} />
          </ModalCloseButton>
        </ModalHeader>
        <ModalBody className="py-4">
          <VStack space="md">
            <AddressFields
              control={control as any}
              namePrefix="address"
              getFormValue={() => getValues().address}
              setFormValue={setValue as any}
            />
          </VStack>
        </ModalBody>
        <ModalFooter className="mt-4">
          <Button variant="outline" action="secondary" onPress={onClose}>
            <ButtonText>Cancel</ButtonText>
          </Button>
          <Button
            className="ml-3"
            onPress={handleSave}
            isDisabled={!canSave || mutation.isPending}
          >
            {mutation.isPending && <ButtonSpinner />}
            <ButtonText>Save</ButtonText>
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}

export default AddressEditModal;
