import React from 'react';
import { ImageBackground } from 'react-native';
import { router } from 'expo-router';
import { useMutation } from '@tanstack/react-query';

import { ScreenLayout } from '@/components/ui/screen-layout';
import SuccessModal from '@/components/ui/success-modal';
import { GRADIENT_BACKGROUND_1 } from '@/constants/images';
import { addMember } from '@/api/member';
import { useMessage } from '@/context/MessageContext';

import { AddMemberFlow } from '@/components/members/add/add-member-flow';
import type { AddMemberFormValues } from '@/components/members/add/types';

export default function AddMemberScreen() {
  const { showMessage } = useMessage();

  const [modalVisible, setModalVisible] = React.useState(false);
  const [modalMessage, setModalMessage] = React.useState('Submitting...');
  const [lastWasSuccess, setLastWasSuccess] = React.useState(false);

  const mutation = useMutation({
    mutationFn: addMember,
    onSuccess: () => {
      setModalVisible(true);
      setModalMessage('Member added successfully!');
      setLastWasSuccess(true);
      showMessage({ type: 'success', message: 'Member added successfully!' });
    },
    onError: (error: any) => {
      setModalMessage(error?.message || 'Failed to add member');
      setLastWasSuccess(false);
      showMessage({ type: 'error', message: error?.message || 'Failed to add member' });
    },
  });

  const handleSubmit = (data: AddMemberFormValues) => {
    mutation.mutate(data);
  };

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_1} className="flex-1" resizeMode="cover">
      <ScreenLayout className="pb-24">
        <AddMemberFlow onSubmit={handleSubmit} submitting={mutation.isPending} />

        <SuccessModal
          visible={modalVisible}
          loading={mutation.isPending}
          message={modalMessage}
          onDismiss={() => {
            setModalVisible(false);
            if (lastWasSuccess) router.back();
          }}
        />
      </ScreenLayout>
    </ImageBackground>
  );
}
