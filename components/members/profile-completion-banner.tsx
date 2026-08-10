import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";

import { CircularProgress } from "@/components/ui/CircularProgress";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { useMembersStore } from "@/stores/membersStore";
import { useVerify } from "@/hooks/useVerify";
import { useMessage } from "@/context/MessageContext";

const ORANGE = "#f97316";
const ORANGE_TRACK = "#ffedd5";

type ProfileCompletionBannerProps = {
  percentage: number;
  missingFields: string[];
};

export function ProfileCompletionBanner({
  percentage,
}: ProfileCompletionBannerProps) {
  const currentMember = useMembersStore((s) => s.currentMember);
  const verifyMutation = useVerify();
  const { showMessage } = useMessage();

  if (percentage >= 100) return null;
  if (currentMember?.recordOnly) return null;

  const panPending = !currentMember?.isPanVerified;
  const banks = currentMember?.banks || [];
  const primaryBank = banks.find((b) => b.isPrimary) || banks[0];
  const bankPending = !primaryBank?.isVerified;
  const canVerify = panPending || !!primaryBank;

  const onVerify = async () => {
    if (!canVerify || verifyMutation.isPending) return;
    try {
      const res = await verifyMutation.mutateAsync({
        verifyPan: panPending,
        bank:
          bankPending && primaryBank
            ? {
                ifscCode: primaryBank.ifscCode,
                accountNumber: primaryBank.accountNumber,
              }
            : undefined,
      });
      const panOk = !panPending || res.isPanVerified;
      const bankOk = !bankPending || res.isBankVerified;
      showMessage({
        type: panOk && bankOk ? "success" : "error",
        message:
          panOk && bankOk
            ? "Verification complete"
            : "Some checks failed. Please try again.",
      });
    } catch (err: any) {
      showMessage({
        type: "error",
        message: err?.message || "Verification failed",
      });
    }
  };

  return (
    <View style={styles.card}>
      <HStack space="md" className="items-center">
        <CircularProgress
          percent={percentage}
          size={56}
          strokeWidth={6}
          color={ORANGE}
          bgColor={ORANGE_TRACK}
          textColor="#0f2b46"
          noText
        />
        <VStack className="flex-1">
          <Text style={styles.title}>Complete your profile</Text>
          <Text style={styles.subtitle}>KYC verification pending</Text>
        </VStack>
        <Pressable
          onPress={onVerify}
          disabled={!canVerify || verifyMutation.isPending}
          style={({ pressed }) => [
            styles.cta,
            (!canVerify || verifyMutation.isPending) && styles.ctaDisabled,
            pressed && styles.ctaPressed,
          ]}
        >
          {verifyMutation.isPending ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.ctaText}>Verify</Text>
          )}
        </Pressable>
      </HStack>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },
  title: {
    color: "#0f2b46",
    fontWeight: "800",
    fontSize: 15,
  },
  subtitle: {
    color: "#64748b",
    fontSize: 12,
    marginTop: 2,
  },
  cta: {
    backgroundColor: ORANGE,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    minWidth: 78,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaDisabled: {
    opacity: 0.6,
  },
  ctaPressed: {
    opacity: 0.85,
  },
  ctaText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 14,
  },
});
