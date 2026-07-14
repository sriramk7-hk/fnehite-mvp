import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addEmail, addPhone, memberKeys, setPrimaryEmail, setPrimaryPhone } from '@/api/member';
import { useMessage } from '@/context/MessageContext';
import { useMembersStore } from '@/stores/membersStore';
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
} from '@/components/ui/modal';
import { Heading } from '@/components/ui/heading';
import { Icon, CloseIcon } from '@/components/ui/icon';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import { VStack } from '@/components/ui/vstack';
import { Input, InputField } from '@/components/ui/input';
import { FormControl, FormControlLabel, FormControlLabelText } from '@/components/ui/form-control';

interface AddContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: any;
  type: 'email' | 'phone';
}

export function AddContactModal({ isOpen, onClose, member, type }: AddContactModalProps) {
  const [value, setValue] = useState('');
  const queryClient = useQueryClient();
  const { showMessage } = useMessage();
  const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);

  const normalize = (v: string) => (type === 'email' ? v.trim().toLowerCase() : v.replace(/\D/g, ''));

  const mutation = useMutation({
    mutationFn: async (val: string) => {
      const normalized = normalize(val);

      const existing = type === 'email'
        ? (member?.emails || []).find((e: any) => normalize(e.email || '') === normalized)
        : (member?.phones || []).find((p: any) => normalize(p.phoneNumber || '') === normalized);

      let recordId: string | undefined = existing?.id;
      let created: any = null;

      if (!recordId) {
        const params = {
          investorProfileId: member.id,
          ...(type === 'email' ? { email: val } : { mobileNumber: val }),
        };
        created = type === 'email' ? await addEmail(params as any) : await addPhone(params as any);
        recordId = type === 'email' ? created.email._id : created.phone._id;
      }

      await (type === 'email'
        ? setPrimaryEmail(recordId!, member.id)
        : setPrimaryPhone(recordId!, member.id));

      return { recordId: recordId!, created, reused: !!existing };
    },
    onSuccess: ({ recordId, created, reused }, val) => {
      showMessage({
        message: reused
          ? `${type === 'email' ? 'Email' : 'Phone'} set as primary`
          : `${type === 'email' ? 'Email' : 'Phone'} added and set as primary`,
        type: 'success',
      });

      if (member) {
        if (type === 'email') {
          const base = (member.emails || []).map((e: any) => ({ ...e, isPrimary: e.id === recordId }));
          const emails = reused
            ? base
            : [...base, { id: recordId, email: val, isVerified: false, isPrimary: true }];
          updateCurrentMember({ emails });
        } else {
          const base = (member.phones || []).map((p: any) => ({ ...p, isPrimary: p.id === recordId }));
          const phones = reused
            ? base
            : [
                ...base,
                {
                  id: recordId,
                  isd: created?.phone?.isd,
                  phoneNumber: val,
                  isVerified: false,
                  isPrimary: true,
                },
              ];
          updateCurrentMember({ phones });
        }
      }

      queryClient.invalidateQueries({ queryKey: memberKeys.all });
      onClose();
      setValue('');
    },
    onError: (error: any) => {
      showMessage({
        message: error.message || `Failed to update ${type}`,
        type: 'error',
      });
    },
  });

  const handleSave = () => {
    if (!value) return;
    mutation.mutate(value);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <ModalBackdrop />
      <ModalContent className="p-4">
        <ModalHeader>
          <Heading size="lg">Add {type === 'email' ? 'Email' : 'Phone Number'}</Heading>
          <ModalCloseButton>
            <Icon as={CloseIcon} />
          </ModalCloseButton>
        </ModalHeader>
        <ModalBody className="py-4">
          <VStack space="md">
            <FormControl>
              <FormControlLabel>
                <FormControlLabelText>
                  {type === 'email' ? 'Email Address' : 'Mobile Number'}
                </FormControlLabelText>
              </FormControlLabel>
              <Input>
                <InputField
                  placeholder={type === 'email' ? 'example@email.com' : '9876543210'}
                  value={value}
                  onChangeText={setValue}
                  keyboardType={type === 'email' ? 'email-address' : 'phone-pad'}
                />
              </Input>
            </FormControl>
          </VStack>
        </ModalBody>
        <ModalFooter className="mt-4">
          <Button variant="outline" action="secondary" onPress={onClose}>
            <ButtonText>Cancel</ButtonText>
          </Button>
          <Button
            className="ml-3"
            onPress={handleSave}
            isDisabled={mutation.isPending || !value}
          >
            {mutation.isPending && <ButtonSpinner />}
            <ButtonText>Add</ButtonText>
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
