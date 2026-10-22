import React from 'react';
import { Pressable, StyleSheet, View, ActivityIndicator } from 'react-native';
import { Camera, Pencil } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Surface } from '@/components/ui/surface';
import { BackHeader } from '@/components/ui/back-header';
import { DashedAvatar } from '@/components/ui/dashed-avatar';
import {
  Actionsheet, ActionsheetBackdrop, ActionsheetContent,
  ActionsheetDragIndicator, ActionsheetDragIndicatorWrapper,
  ActionsheetItem, ActionsheetItemText, ActionsheetScrollView,
} from '@/components/ui/actionsheet';
import { AddContactModal } from '@/components/members/contact-modals';
import { useMembersStore } from '@/stores/membersStore';
import { editMember, memberKeys, requestPhotoUpload, confirmPhotoUpload } from '@/api/member';
import { investorKeys } from '@/api/investors';
import { useMessage } from '@/context/MessageContext';
import { uploadImageAsset, getR2PublicUrl } from '@/utils/upload';
import {
  getMaskedPhone, getMaskedEmail, getMaskedDob,
} from '@/utils/util';
import { OCCUPATION_OPTIONS } from '@/constants/select';
import { THEME_COLORS } from '@/constants/theme';
import { PanStatusRow } from '@/components/members/pan-status-row';
import { AddressEditModal } from '@/components/members/address-edit-modal';
import { GovernedByGuardianCard } from '@/components/members/governed-by-guardian-card';

const MARITAL_STATUS_OPTIONS = [
  { name: 'Single', value: 'single' },
  { name: 'Married', value: 'married' },
  { name: 'Divorced', value: 'divorced' },
  { name: 'Widowed', value: 'widowed' },
];

type FieldRowProps = {
  label: string;
  value?: string | null;
  editable?: boolean;
  onPress?: () => void;
  first?: boolean;
};

function formatAddress(address: any): string {
  if (!address) return 'Add address';
  const parts = [
    address.addressLine1,
    address.addressLine2,
    address.city,
    address.state,
    address.postalCode,
    address.country,
  ].filter(Boolean);
  return parts.length ? parts.join(', ') : 'Add address';
}

function FieldRow({ label, value, editable, onPress, first }: FieldRowProps) {
  const content = (
    <VStack style={[styles.fieldRow, first && styles.fieldRowFirst]}>
      <HStack className="items-center justify-between">
        <VStack className="flex-1">
          <Text style={styles.fieldLabel}>{label}</Text>
          <Text style={styles.fieldValue}>{value ?? '—'}</Text>
        </VStack>
        {editable ? <Pencil size={16} color="#94a3b8" /> : null}
      </HStack>
    </VStack>
  );
  return editable ? <Pressable onPress={onPress}>{content}</Pressable> : content;
}

export default function PersonalDetailsScreen() {
  const currentMember = useMembersStore((s) => s.currentMember);
  const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);
  const updateMemberInList = useMembersStore((s) => s.updateMemberInList);
  const { showMessage } = useMessage();
  const queryClient = useQueryClient();

  const memberId = currentMember?.id;
  const profileImageUrl = currentMember?.profileImage ? getR2PublicUrl(currentMember.profileImage) : null;
  const primaryPhone = currentMember?.phones?.find((p) => p.isPrimary) || currentMember?.phones?.[0];
  const primaryEmail = currentMember?.emails?.find((e) => e.isPrimary) || currentMember?.emails?.[0];

  const [selectedAsset, setSelectedAsset] = React.useState<ImagePicker.ImagePickerAsset | null>(null);
  const [uploadProgress, setUploadProgress] = React.useState(0);
  const [contactModal, setContactModal] = React.useState<{ isOpen: boolean; type: 'email' | 'phone' }>({ isOpen: false, type: 'email' });
  const [addressOpen, setAddressOpen] = React.useState(false);
  const [sheet, setSheet] = React.useState<'maritalStatus' | 'occupation' | null>(null);
  const sheetOptions = sheet === 'maritalStatus'
    ? MARITAL_STATUS_OPTIONS
    : sheet === 'occupation'
    ? OCCUPATION_OPTIONS
    : [];
  const sheetTitle = sheet === 'maritalStatus'
    ? 'Change Marital Status'
    : sheet === 'occupation'
    ? 'Change Occupation'
    : '';
  const sheetSelected = sheet === 'maritalStatus'
    ? (currentMember as any)?.maritalStatus
    : sheet === 'occupation'
    ? (currentMember as any)?.occupation
    : undefined;

  const photoMutation = useMutation({
    mutationFn: async (asset: ImagePicker.ImagePickerAsset) => {
      if (!memberId) throw new Error('No member selected');
      const fileName = asset.fileName || `profile_${Date.now()}.jpg`;
      const fileType = asset.mimeType || 'image/jpeg';
      const { data: uploadData } = await requestPhotoUpload({ memberId, fileType, fileName });
      await uploadImageAsset(asset.uri, uploadData.presignedUrl, fileType, (pct) => setUploadProgress(pct));
      await confirmPhotoUpload({ memberId, mediaId: uploadData.mediaId, storageKey: uploadData.storageKey });
      return uploadData.storageKey;
    },
    onSuccess: (storageKey) => {
      if (memberId) {
        updateMemberInList(memberId, { profileImage: storageKey });
      } else {
        updateCurrentMember({ profileImage: storageKey });
      }
      showMessage({ message: 'Photo updated successfully', type: 'success' });
      setSelectedAsset(null);
      setUploadProgress(0);
      queryClient.invalidateQueries({ queryKey: memberKeys.all });
      queryClient.invalidateQueries({ queryKey: investorKeys.all });
    },
    onError: (error: any) => {
      showMessage({ message: error.message || 'Failed to upload photo', type: 'error' });
    },
  });

  const patchMutation = useMutation({
    mutationFn: (data: any) => editMember(memberId!, data),
    onSuccess: (_, vars) => {
      showMessage({ message: 'Profile updated', type: 'success' });
      updateCurrentMember(vars);
      queryClient.invalidateQueries({ queryKey: memberKeys.all });
    },
    onError: (error: any) => {
      showMessage({ message: error.message || 'Failed to update profile', type: 'error' });
    },
  });

  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      showMessage({ type: 'error', message: 'Photo library permission required' });
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'images',
      allowsEditing: true,
      quality: 0.85,
    });
    if (!result.canceled && result.assets?.[0]) {
      setSelectedAsset(result.assets[0]);
      photoMutation.mutate(result.assets[0]);
    }
  };

  return (
    <ScreenLayout className="pb-24">
      <VStack space="md">
        <BackHeader title="Personal details" />

        <VStack space="sm" className="items-center" style={styles.avatarBlock}>
          <DashedAvatar
            name={currentMember?.name}
            imageUrl={selectedAsset?.uri || profileImageUrl}
            size={96}
            dashed={false}
          />
          <Pressable onPress={handlePickImage} style={styles.editPill}>
            <HStack space="xs" className="items-center">
              <Camera size={14} color="#0f172a" />
              <Text style={styles.editPillText}>Edit</Text>
            </HStack>
          </Pressable>
          {photoMutation.isPending && (
            <HStack space="sm" className="items-center mt-1">
              <ActivityIndicator size="small" color={THEME_COLORS[500]} />
              <Text style={{ color: '#0369a1', fontSize: 12 }}>Uploading… {uploadProgress}%</Text>
            </HStack>
          )}
        </VStack>

        <Surface className="rounded-xl overflow-hidden">
          <FieldRow first label="Full name" value={currentMember?.name} />
          <FieldRow label="Date of Birth" value={getMaskedDob(currentMember?.dateOfBirth)} />
          <FieldRow label="Gender" value={(currentMember as any)?.gender} />

          {!currentMember?.recordOnly && (
            <>
              <FieldRow
                label="Mobile Number"
                value={primaryPhone ? getMaskedPhone(primaryPhone.phoneNumber) : '—'}
                editable
                onPress={() => setContactModal({ isOpen: true, type: 'phone' })}
              />
              <FieldRow
                label="Email"
                value={primaryEmail ? getMaskedEmail(primaryEmail.email) : '—'}
                editable
                onPress={() => setContactModal({ isOpen: true, type: 'email' })}
              />
              <PanStatusRow />
              <FieldRow
                label="Marital Status"
                value={(currentMember as any)?.maritalStatus}
                editable
                onPress={() => setSheet('maritalStatus')}
              />
              <FieldRow
                label="Occupation"
                value={(currentMember as any)?.occupation}
                editable
                onPress={() => setSheet('occupation')}
              />
              <FieldRow
                label="Address"
                value={formatAddress(currentMember?.address)}
                editable
                onPress={() => setAddressOpen(true)}
              />
            </>
          )}
        </Surface>

        {currentMember?.recordOnly && <GovernedByGuardianCard />}
      </VStack>

      <AddressEditModal isOpen={addressOpen} onClose={() => setAddressOpen(false)} />

      <AddContactModal
        isOpen={contactModal.isOpen}
        onClose={() => setContactModal({ ...contactModal, isOpen: false })}
        member={currentMember}
        type={contactModal.type}
      />

      <Actionsheet isOpen={sheet !== null} onClose={() => setSheet(null)}>
        <ActionsheetBackdrop />
        <ActionsheetContent scrollable={false} className="pb-8 bg-white rounded-t-3xl">
          <ActionsheetDragIndicatorWrapper>
            <ActionsheetDragIndicator />
          </ActionsheetDragIndicatorWrapper>
          <Text style={styles.sheetTitle}>{sheetTitle}</Text>
          <ActionsheetScrollView className="w-full">
            {sheetOptions.map((o) => {
              const isSelected = o.value === sheetSelected;
              return (
                <ActionsheetItem
                  key={o.value}
                  onPress={() => {
                    const field = sheet;
                    setSheet(null);
                    if (field && o.value !== sheetSelected) {
                      patchMutation.mutate({ [field]: o.value });
                    }
                  }}
                >
                  <ActionsheetItemText
                    className={isSelected ? 'font-bold' : ''}
                    style={{ color: isSelected ? THEME_COLORS[500] : '#0f172a' }}
                  >
                    {o.name}
                  </ActionsheetItemText>
                </ActionsheetItem>
              );
            })}
          </ActionsheetScrollView>
        </ActionsheetContent>
      </Actionsheet>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  avatarBlock: {
    paddingVertical: 12,
  },
  editPill: {
    marginTop: -14,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  editPillText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0f172a',
  },
  fieldRow: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  fieldRowFirst: {
    borderTopWidth: 0,
  },
  fieldLabel: {
    fontSize: 12,
    color: '#94a3b8',
  },
  fieldValue: {
    fontSize: 15,
    color: '#0f172a',
    fontWeight: '700',
    marginTop: 2,
  },
  sheetTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 8,
    marginBottom: 4,
    alignSelf: 'flex-start',
    paddingHorizontal: 4,
  },
});
