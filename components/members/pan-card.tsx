import React from 'react';
import { Surface } from '@/components/ui/surface';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { Badge, BadgeIcon, BadgeText } from '@/components/ui/badge';
import { CheckIcon, CloseCircleIcon } from '@/components/ui/icon';
import { StyleSheet, View } from 'react-native';
import { useMembersStore } from '@/stores/membersStore';
import { getMaskedPAN } from '@/utils/util';

export default function PANCard({masked = true,}: {masked?: boolean;}) {

  const pan = useMembersStore((s) => s.currentMember?.pan || "");
  const isPANVerifiesd = useMembersStore((s) => s.currentMember?.isPanVerified);

  return (
    <Surface className="p-4">
      <HStack className="items-center justify-between">
        <VStack space="xs">
          <Text className="text-xs text-typography-500">Permanent Account Number</Text>
          <Text className="text-base font-bold">{getMaskedPAN(pan, masked)}</Text>
        </VStack>

        <View>
          <Badge size="md" variant="solid" action={isPANVerifiesd ? 'success' : 'error'} className="rounded border">
            <BadgeText>{isPANVerifiesd ? 'VERIFIED' : 'NOT VERIFIED'}</BadgeText>
            <BadgeIcon as={isPANVerifiesd ? CheckIcon : CloseCircleIcon} />
          </Badge>
        </View>
      </HStack>
    </Surface>
  );
}

const styles = StyleSheet.create({});
