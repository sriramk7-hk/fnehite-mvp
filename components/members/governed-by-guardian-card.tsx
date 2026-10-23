import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { FINHITE_LIGHT } from '@/constants/theme';
import { useGuardianOfCurrentMember } from '@/hooks/useGuardianOfCurrentMember';

export function GovernedByGuardianCard() {
    const router = useRouter();
    const guardian = useGuardianOfCurrentMember();

    if (!guardian) return null;

    const primaryBank = guardian.banks?.find((b) => b.isPrimary) || guardian.banks?.[0];
    const kycStatus = guardian.isPanVerified ? 'Verified' : 'Not verified';

    const openGuardian = () => router.push(`/(members)/edit/${guardian.id}`);

    return (
        <Pressable onPress={openGuardian} style={styles.card}>
            <VStack space="sm">
                <HStack className="items-center justify-between">
                    <HStack space="xs" className="items-center">
                        <MaterialIcons name="shield" size={16} color={FINHITE_LIGHT.primary} />
                        <Text className="text-xs font-semibold" style={{ color: FINHITE_LIGHT.primary, letterSpacing: 0.5 }}>
                            GOVERNED BY
                        </Text>
                    </HStack>
                    <MaterialIcons name="chevron-right" size={20} color={FINHITE_LIGHT.muted} />
                </HStack>

                <Text className="text-lg font-bold text-typography-900">
                    {guardian.name}
                </Text>

                <VStack space="xs" className="pt-1">
                    <DetailRow label="KYC" value={kycStatus} good={guardian.isPanVerified} />
                    <DetailRow label="PAN" value={guardian.pan || '—'} />
                    <DetailRow
                        label="Bank"
                        value={
                            primaryBank
                                ? `${primaryBank.bankName || 'Bank'} •••• ${(primaryBank.accountNumber || '').slice(-4)}`
                                : 'No bank linked'
                        }
                    />
                    <DetailRow
                        label="AutoPay"
                        value={
                            guardian.mandates && guardian.mandates.length > 0
                                ? `${guardian.mandates.filter((m) => m.isActive).length} active`
                                : 'None'
                        }
                    />
                </VStack>

                <Text className="text-[11px] text-typography-500 pt-1">
                    Investments for this minor are executed through {guardian.name}{"'s account."}
                </Text>
            </VStack>
        </Pressable>
    );
}

function DetailRow({ label, value, good }: { label: string; value: string; good?: boolean }) {
    return (
        <HStack style={styles.detailRow}>
            <Text className="text-xs text-typography-500" style={styles.detailLabel}>{label}</Text>
            <Text
                className="text-sm font-semibold"
                style={[styles.detailValue, { color: good ? '#10b981' : FINHITE_LIGHT.ink }]}
            >
                {value}
            </Text>
        </HStack>
    );
}

const styles = StyleSheet.create({
    detailRow: {
        alignItems: 'flex-start',
        gap: 12,
    },
    detailLabel: {
        width: 64,
        flexShrink: 0,
    },
    detailValue: {
        flex: 1,
        minWidth: 0,
        textAlign: 'right',
    },
    card: {
        padding: 14,
        borderRadius: 16,
        backgroundColor: FINHITE_LIGHT.primarySoft,
        borderWidth: 1,
        borderColor: FINHITE_LIGHT.line,
    },
});

export default GovernedByGuardianCard;
