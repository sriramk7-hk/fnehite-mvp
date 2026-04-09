import React from 'react';
import { View, Alert } from 'react-native';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { ThemedText } from '@/components/themed-text';
import { Surface } from '@/components/ui/surface';
import { Button, ButtonText, ButtonIcon } from '@/components/ui/button';
import { TrashIcon, MailIcon, PhoneIcon } from 'lucide-react-native';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteEmail, deletePhone, memberKeys, setPrimaryEmail, setPrimaryPhone } from '@/api/member';
import { useMessage } from '@/context/MessageContext';
import { THEME_COLORS } from '@/constants/theme';
import { AddContactModal } from './contact-modals';
import { PlusIcon } from 'lucide-react-native';
import { useMembersStore } from '@/stores/membersStore';
import { Badge, BadgeText } from '@/components/ui/badge';

export default function ContactManagement({ member }: { member: any }) {
  const queryClient = useQueryClient();
  const { showMessage } = useMessage();
  const currentMember = useMembersStore((s) => s.currentMember);
  const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);
  const emails = member?.emails || [];
  const phones = member?.phones || [];

  const [contactModal, setContactModal] = React.useState<{
    isOpen: boolean;
    type: 'email' | 'phone';
  }>({ isOpen: false, type: 'email' });

  const openAddEmail = () => setContactModal({ isOpen: true, type: 'email' });
  const openAddPhone = () => setContactModal({ isOpen: true, type: 'phone' });
  const closeContactModal = () => setContactModal({ ...contactModal, isOpen: false });

  const setPrimaryEmailMutation = useMutation({
    mutationFn: (emailId: string) => setPrimaryEmail(emailId, member?.id),
    onSuccess: (_, emailId) => {
      showMessage({ message: "Primary email updated", type: "success" });
      if (currentMember) {
        updateCurrentMember({
          emails: currentMember.emails.map((e: any) => ({
            ...e,
            isPrimary: e.id === emailId
          }))
        });
      }
      queryClient.invalidateQueries({ queryKey: memberKeys.all });
    },
    onError: (error: any) => {
      showMessage({ message: error.message || "Failed to set primary email", type: "error" });
    }
  });

  const setPrimaryPhoneMutation = useMutation({
    mutationFn: (phoneId: string) => setPrimaryPhone(phoneId, member?.id),
    onSuccess: (_, phoneId) => {
      showMessage({ message: "Primary phone updated", type: "success" });
      if (currentMember) {
        updateCurrentMember({
          phones: currentMember.phones.map((p: any) => ({
            ...p,
            isPrimary: p.id === phoneId
          }))
        });
      }
      queryClient.invalidateQueries({ queryKey: memberKeys.all });
    },
    onError: (error: any) => {
      showMessage({ message: error.message || "Failed to set primary phone", type: "error" });
    }
  });

  const deleteEmailMutation = useMutation({
    mutationFn: (emailId: string) => deleteEmail(emailId, member?.id),
    onSuccess: (_, emailId) => {
      showMessage({ message: "Email deleted successfully", type: "success" });
      if (currentMember) {
        updateCurrentMember({
          emails: currentMember.emails.filter((e: any) => e.id !== emailId)
        });
      }
      queryClient.invalidateQueries({ queryKey: memberKeys.all });
    },
    onError: (error: any) => {
      showMessage({ message: error.message || "Failed to delete email", type: "error" });
    }
  });

  const deletePhoneMutation = useMutation({
    mutationFn: (phoneId: string) => deletePhone(phoneId, member?.id),
    onSuccess: (_, phoneId) => {
      showMessage({ message: "Phone number deleted successfully", type: "success" });
      if (currentMember) {
        updateCurrentMember({
          phones: currentMember.phones.filter((p: any) => p.id !== phoneId)
        });
      }
      queryClient.invalidateQueries({ queryKey: memberKeys.all });
    },
    onError: (error: any) => {
      showMessage({ message: error.message || "Failed to delete phone", type: "error" });
    }
  });

  const handleDeleteEmail = (id: string, email: string) => {
    if (emails.length <= 1) {
      showMessage({ message: "At least one email is required", type: "error" });
      return;
    }
    Alert.alert("Delete Email", `Are you sure you want to delete ${email}?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteEmailMutation.mutate(id) }
    ]);
  };

  const handleDeletePhone = (id: string, phone: string) => {
    if (phones.length <= 1) {
      showMessage({ message: "At least one phone number is required", type: "error" });
      return;
    }
    Alert.alert("Delete Phone", `Are you sure you want to delete ${phone}?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deletePhoneMutation.mutate(id) }
    ]);
  };

  return (
    <VStack space="lg">
      <Surface className="p-4">
        <VStack space="md">
          <HStack className="justify-between items-center">
            <ThemedText type="subtitle">Emails</ThemedText>
            <Button variant="link" size="xs" onPress={openAddEmail}>
              <ButtonIcon as={PlusIcon} size="xs" />
              <ButtonText className="text-xs">Add Email</ButtonText>
            </Button>
          </HStack>
          {emails.map((e: any) => (
            <HStack key={e._id || e.id} className="justify-between items-center p-2 rounded-lg bg-gray-50 mb-2">
              <HStack space="sm" className="items-center flex-1">
                <MailIcon size={16} color={THEME_COLORS[500]} />
                <ThemedText>{e.email}</ThemedText>
                {e.isPrimary && (
                  <Badge size="sm" action="info" variant="solid" className="bg-blue-600 rounded-full ml-2">
                    <BadgeText className="text-white text-[10px]">PRIMARY</BadgeText>
                  </Badge>
                )}
              </HStack>
              <HStack space="sm" className="items-center">
                {!e.isPrimary && (
                  <Button variant="link" size="xs" onPress={() => setPrimaryEmailMutation.mutate(e.id)} isDisabled={setPrimaryEmailMutation.isPending}>
                    <ButtonText className="text-xs">Set Primary</ButtonText>
                  </Button>
                )}
                <Button variant="link" action="negative" size="xs" onPress={() => handleDeleteEmail(e.id, e.email)} isDisabled={e.isPrimary || deleteEmailMutation.isPending}>
                  <ButtonIcon as={TrashIcon} size="xs" />
                </Button>
              </HStack>
            </HStack>
          ))}
        </VStack>
      </Surface>

      <Surface className="p-4">
        <VStack space="md">
          <HStack className="justify-between items-center">
            <ThemedText type="subtitle">Phone Numbers</ThemedText>
            <Button variant="link" size="xs" onPress={openAddPhone}>
              <ButtonIcon as={PlusIcon} size="xs" />
              <ButtonText className="text-xs">Add Phone</ButtonText>
            </Button>
          </HStack>
          {phones.map((p: any) => (
            <HStack key={p._id || p.id} className="justify-between items-center p-2 rounded-lg bg-gray-50 mb-2">
              <HStack space="sm" className="items-center flex-1">
                <PhoneIcon size={16} color={THEME_COLORS[500]} />
                <ThemedText>+{p.isd} {p.phoneNumber}</ThemedText>
                {p.isPrimary && (
                  <Badge size="sm" action="info" variant="solid" className="bg-blue-600 rounded-full ml-2">
                    <BadgeText className="text-white text-[10px]">PRIMARY</BadgeText>
                  </Badge>
                )}
              </HStack>
              <HStack space="sm" className="items-center">
                {!p.isPrimary && (
                  <Button variant="link" size="xs" onPress={() => setPrimaryPhoneMutation.mutate(p.id)} isDisabled={setPrimaryPhoneMutation.isPending}>
                    <ButtonText className="text-xs">Set Primary</ButtonText>
                  </Button>
                )}
                <Button variant="link" action="negative" size="xs" onPress={() => handleDeletePhone(p.id, p.phoneNumber)} isDisabled={p.isPrimary || deletePhoneMutation.isPending}>
                  <ButtonIcon as={TrashIcon} size="xs" />
                </Button>
              </HStack>
            </HStack>
          ))}
        </VStack>
      </Surface>

      <AddContactModal
        isOpen={contactModal.isOpen}
        onClose={closeContactModal}
        member={member}
        type={contactModal.type}
      />
    </VStack>
  );
}
