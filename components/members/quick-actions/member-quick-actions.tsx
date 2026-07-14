import { HStack } from "@/components/ui/hstack";
import { MEMBER_ACTION_TILES } from "@/constants/member-portfolio";
import type { MemberActionValue } from "@/enums/member-portfolio";
import { QuickActionTile } from "./quick-action-tile";

type Props = {
	onAction: (key: MemberActionValue) => void;
};

export function MemberQuickActions({ onAction }: Props) {
	return (
		<HStack space="md" className="w-full px-1">
			{MEMBER_ACTION_TILES.map((tile) => (
				<QuickActionTile
					key={tile.key}
					label={tile.label}
					icon={tile.icon}
					iconColor={tile.iconColor}
					tileBg={tile.tileBg}
					onPress={() => onAction(tile.key)}
				/>
			))}
		</HStack>
	);
}
