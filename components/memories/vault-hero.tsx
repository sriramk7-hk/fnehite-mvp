import React from 'react';
import { View } from 'react-native';
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { useFinhiteTheme } from "@/hooks/use-finhite-theme";
import { WHITE } from "@/constants/theme";

interface VaultHeroProps {
  totalMilestones: number;
  description: string;
  memberProfiles?: { id: string, name: string, profileImage?: string }[];
  breakdown?: { name: string; count: number }[];
  thisYearCount?: number;
}

export const TheVaultHeroCard = ({
  totalMilestones = 0,
  description,
  breakdown,
  thisYearCount,
}: VaultHeroProps) => {
  const theme = useFinhiteTheme();

  const breakdownParts: { count: number; label: string }[] = [];
  if (breakdown && breakdown.length > 0) {
    for (const b of breakdown) breakdownParts.push({ count: b.count, label: b.name.toUpperCase() });
  }
  if (typeof thisYearCount === 'number') {
    breakdownParts.push({ count: thisYearCount, label: 'THIS YEAR' });
  }

  return (
    <Box
      className="rounded-2xl overflow-hidden"
      style={{ backgroundColor: theme.primary }}
    >
      <VStack space="md" className="p-6">
        <Text
          className="text-[10px] font-bold uppercase tracking-widest mb-1"
          style={{ color: theme.goldSoft }}
        >
          Family Memories
        </Text>

        <HStack space="sm" className="items-baseline">
          <Text className="text-6xl font-bold font-heading -ml-1" style={{ color: WHITE }}>
            {totalMilestones}
          </Text>
          <Text className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>
            Milestones Captured
          </Text>
        </HStack>

        <Text className="text-sm mt-2 leading-relaxed max-w-[95%]" style={{ color: 'rgba(255,255,255,0.9)' }}>
          {description}
        </Text>

        {breakdownParts.length > 0 ? (
          <>
            <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.25)', marginTop: 12 }} />
            <HStack space="lg" className="items-center mt-1">
              {breakdownParts.map((part, i) => (
                <HStack key={`${part.label}-${i}`} space="xs" className="items-baseline">
                  <Text className="text-sm font-bold" style={{ color: WHITE }}>{part.count}</Text>
                  <Text className="text-[11px] font-bold tracking-wider" style={{ color: theme.goldSoft }}>
                    {part.label}
                  </Text>
                </HStack>
              ))}
            </HStack>
          </>
        ) : null}
      </VStack>
    </Box>
  );
};
