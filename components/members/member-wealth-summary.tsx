import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Surface } from "@/components/ui/surface";
import { AnimatedNumber } from "@/components/ui/animated-number";
import constants from "@/constants/constants";
import { ACCENT_COLORS } from "@/constants/theme";
import { formatWithCommas } from "@/utils/util";
import { useMembersStore } from "@/stores";

export default function MemberWealthSummary() {
	const currentMember = useMembersStore((state) => state.currentMember);

	const fundChanges = currentMember?.change || 0;
	const isFundPositive = fundChanges >= 0;
	const investedAmounts = currentMember?.investedAmount || 0;
	const currentValue = currentMember?.currentValue || 0;
	const xirr = currentMember?.xirr || 0;
	const isXirrPositive = xirr >= 0;
	const percentage = currentMember?.percentChange || 0;

	return (
		<Surface isGradient>
			<VStack className="p-6" space="xl">
				<VStack space="xs">
					<Text className="text-sm uppercase text-white/70 tracking-widest font-medium">
						CURRENT MEMBER WEALTH
					</Text>
					<AnimatedNumber
						value={currentValue}
						prefix={constants.CURRENCY_SYMBOL}
						className="text-5xl font-bold text-white tracking-tight"
					/>
					<HStack space="xs" className="items-center">
						<Text className="text-sm text-white/70">Today:</Text>
						<Text
							className="text-sm font-bold"
							style={{ color: isFundPositive ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red }}
						>
							{isFundPositive ? "+" : ""}
							{formatWithCommas(fundChanges)} ({percentage}%)
						</Text>
						<MaterialCommunityIcons
							name={isFundPositive ? "trending-up" : "trending-down"}
							size={14}
							color={isFundPositive ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red}
						/>
					</HStack>
				</VStack>

				<HStack space="md">
					<VStack className="flex-1 bg-white/10 p-4 rounded-xl" space="xs">
						<Text className="text-[10px] uppercase text-white/80 font-medium tracking-wider">
							TOTAL INVESTED
						</Text>
						<AnimatedNumber
							value={investedAmounts}
							prefix={constants.CURRENCY_SYMBOL}
							className="text-xl font-bold text-white"
						/>
					</VStack>

					<VStack className="flex-1 bg-white/10 p-4 rounded-xl" space="xs">
						<Text className="text-[10px] uppercase text-white/80 font-medium tracking-wider">
							OVERALL XIRR
						</Text>
						<HStack space="xs" className="items-center">
							<AnimatedNumber
								value={xirr}
								suffix="%"
								className="text-xl font-bold"
								style={{ color: isXirrPositive ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red }}
							/>
							<MaterialCommunityIcons
								name={isXirrPositive ? "trending-up" : "trending-down"}
								size={18}
								color={isXirrPositive ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red}
							/>
						</HStack>
					</VStack>
				</HStack>
			</VStack>
		</Surface>
	);
}
