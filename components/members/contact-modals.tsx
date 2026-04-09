import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addEmail, addPhone, memberKeys } from '@/api/member';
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

  const mutation = useMutation({
    mutationFn: async (val: string) => {
      const params = {
        investorProfileId: member.id,
        ...(type === 'email' ? { email: val } : { mobileNumber: val }),
      };
      return type === 'email' ? addEmail(params as any) : addPhone(params as any);
    },
    onSuccess: (data, val) => {
      showMessage({
        message: `${type === 'email' ? 'Email' : 'Phone'} added successfully`,
        type: 'success',
      });

      if (member) {
        if (type === 'email') {
          updateCurrentMember({
            emails: [...(member.emails || []), { id: data.email._id, email: val, isVerified: false }]
          });
        } else {
          updateCurrentMember({
            phones: [...(member.phones || []), { id: data.phone._id, isd: data.phone.isd, phoneNumber: val, isVerified: false }]
          });
        }
      }

      queryClient.invalidateQueries({ queryKey: memberKeys.all });
      onClose();
      setValue('');
    },
    onError: (error: any) => {
      showMessage({
        message: error.message || `Failed to add ${type}`,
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
