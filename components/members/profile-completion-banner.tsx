import { CircularProgress } from "@/components/ui/CircularProgress";
import { HStack } from "@/components/ui/hstack";
import { Surface } from "@/components/ui/surface";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { THEME_COLORS } from "@/constants/theme";

type ProfileCompletionBannerProps = {
  percentage: number;
  missingFields: string[];
};

export function ProfileCompletionBanner({
  percentage,
  missingFields,
}: ProfileCompletionBannerProps) {
  if (percentage >= 100) return null;

  return (
    <Surface className="p-4 rounded-xl border border-warning-200 bg-warning-50">
      <HStack space="md" className="items-center">
        <CircularProgress
          percent={percentage}
          size={80}
          strokeWidth={8}
          color={THEME_COLORS[500]}
        />
        <VStack className="flex-1">
          <Text className="font-bold text-lg">
            Profile Incomplete ({percentage}%)
          </Text>
          <Text size="sm" className="text-gray-600">
            Complete these items to enable all features: {"\n"}
            {missingFields.join(", ")}
          </Text>
        </VStack>
      </HStack>
    </Surface>
  );
}
