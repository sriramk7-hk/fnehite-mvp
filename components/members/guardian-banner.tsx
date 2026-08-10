import React from 'react';
import { View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { FINHITE_LIGHT } from '@/constants/theme';
import { useMembersStore } from '@/stores';

export function GuardianBanner() {
    const currentMember = useMembersStore((s) => s.currentMember);

    if (!currentMember?.recordOnly) return null;

    const guardianName = currentMember.guardianName || 'the guardian';

    return (
        <View
            style={{
                padding: 12,
                borderRadius: 16,
                backgroundColor: FINHITE_LIGHT.primarySoft,
                marginHorizontal: 16,
                marginTop: 8,
            }}
        >
            <HStack space="sm" className="items-center">
                <MaterialIcons name="account-balance" size={18} color={FINHITE_LIGHT.primary} />
                <VStack className="flex-1">
                    <Text className="text-xs font-semibold" style={{ color: FINHITE_LIGHT.primary }}>
                        Bank & KYC via {guardianName}
                    </Text>
                    <Text className="text-[11px] text-typography-600" numberOfLines={2}>
                        Investments for {currentMember.name} are executed through {guardianName}'s account.
                    </Text>
                </VStack>
            </HStack>
        </View>
    );
}

export default GuardianBanner;
