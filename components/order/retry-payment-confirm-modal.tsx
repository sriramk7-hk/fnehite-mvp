import React from 'react';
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
import { Button, ButtonText } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import constants from '@/constants/constants';
import { formatWithCommas } from '@/utils/util';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  fundName: string;
  amount?: number;
  onConfirm: () => void;
};

export function RetryPaymentConfirmModal({ isOpen, onClose, fundName, amount, onConfirm }: Props) {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <ModalBackdrop />
      <ModalContent className="p-4">
        <ModalHeader>
          <Heading size="lg">Retry payment</Heading>
          <ModalCloseButton>
            <Icon as={CloseIcon} />
          </ModalCloseButton>
        </ModalHeader>
        <ModalBody className="py-4">
          <VStack space="sm">
            <Text>
              Retry payment{amount ? ` of ${constants.CURRENCY_SYMBOL}${formatWithCommas(amount)}` : ''} for
            </Text>
            <Text className="font-semibold">{fundName}?</Text>
          </VStack>
        </ModalBody>
        <ModalFooter className="mt-4">
          <Button variant="outline" action="secondary" onPress={onClose}>
            <ButtonText>Cancel</ButtonText>
          </Button>
          <Button className="ml-3" onPress={handleConfirm}>
            <ButtonText>Confirm</ButtonText>
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
