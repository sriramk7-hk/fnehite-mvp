import type { SIPOrder } from "@/components/sip/sip-card";
import { SIP_STATUS_BADGE, SIP_STATUS_LABELS } from "@/constants/member-portfolio";
import { SIP_PLAN_STATUS } from "@/enums/funds";
import { ActivityRowShell } from "./activity-row-shell";

type Props = {
	sipOrder: SIPOrder;
	onPress?: (sipOrder: SIPOrder) => void;
};

export function SipActivityRow({ sipOrder, onPress }: Props) {
	const totalAmount = sipOrder.funds.reduce((acc, f) => acc + (f.amount || 0), 0);
	const title = sipOrder.funds[0]?.name ?? "SIP";
	const isPaused = !sipOrder.isActive && sipOrder.status !== SIP_PLAN_STATUS.CANCELLED;
	const statusKey = isPaused ? "paused" : sipOrder.status;
	const label = SIP_STATUS_LABELS[statusKey] ?? sipOrder.statusText ?? "";
	const style = SIP_STATUS_BADGE[statusKey] ?? SIP_STATUS_BADGE[SIP_PLAN_STATUS.ACTIVE];
	const nextDate = sipOrder.nextInstallmentDate
		? new Date(sipOrder.nextInstallmentDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })
		: null;
	const subtitle = nextDate ? `Monthly · next ${nextDate}` : "Monthly";

	return (
		<ActivityRowShell
			icon={isPaused ? "pause-circle-outline" : "sync"}
			iconBg={isPaused ? "#fee2e2" : "#e0f2fe"}
			iconColor={isPaused ? "#b91c1c" : "#0284c7"}
			title={title}
			subtitle={subtitle}
			amount={totalAmount}
			statusLabel={label}
			statusStyle={style}
			onPress={onPress ? () => onPress(sipOrder) : undefined}
		/>
	);
}
