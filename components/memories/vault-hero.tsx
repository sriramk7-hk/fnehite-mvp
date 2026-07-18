import React from 'react';
import { View } from 'react-native';
import { Surface } from "@/components/ui/surface";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";

interface VaultHeroProps {
  totalMilestones: number;
  description: string;
  // Kept for API compatibility with callers that still pass profiles; not rendered.
  memberProfiles?: { id: string, name: string, profileImage?: string }[];
  // When provided, renders the per-member breakdown row shown in the family
  // memories screen (e.g. "5 SRIRAM · 1 ADHIN · 6 THIS YEAR").
  breakdown?: { name: string; count: number }[];
  thisYearCount?: number;
}

export const TheVaultHeroCard = ({
  totalMilestones = 0,
  description,
  breakdown,
  thisYearCount,
}: VaultHeroProps) => {

  const breakdownParts: { count: number; label: string }[] = [];
  if (breakdown && breakdown.length > 0) {
    for (const b of breakdown) breakdownParts.push({ count: b.count, label: b.name.toUpperCase() });
  }
  if (typeof thisYearCount === 'number') {
    breakdownParts.push({ count: thisYearCount, label: 'THIS YEAR' });
  }

  return (
    <Surface isGradient>
      <VStack space="md" className="p-6">
        <Text className="text-[#a0d2eb] text-[10px] font-bold uppercase tracking-widest mb-1">
          Family Memories
        </Text>

        <HStack space="sm" className="items-baseline">
          <Text className="text-white text-6xl font-bold font-heading -ml-1">
            {totalMilestones}
          </Text>
          <Text className="text-white/80 text-sm font-medium">Milestones Captured</Text>
        </HStack>

        <Text className="text-white/90 text-sm mt-2 leading-relaxed max-w-[95%]">
          {description}
        </Text>

        {breakdownParts.length > 0 ? (
          <>
            <View className="h-px bg-white/25 mt-3" />
            <HStack space="lg" className="items-center mt-1">
              {breakdownParts.map((part, i) => (
                <HStack key={`${part.label}-${i}`} space="xs" className="items-baseline">
                  <Text className="text-white text-sm font-bold">{part.count}</Text>
                  <Text className="text-[#a0d2eb] text-[11px] font-bold tracking-wider">
                    {part.label}
                  </Text>
                </HStack>
              ))}
            </HStack>
          </>
        ) : null}
      </VStack>
    </Surface>
  );
};
