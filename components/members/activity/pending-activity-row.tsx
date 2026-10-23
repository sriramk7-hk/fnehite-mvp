import { scheduledProcessingText } from "@/utils/purchase-allocation";
import type { PendingOrder } from "@/components/order/order-card";
import {
	PENDING_ORDER_STATUS_BADGE,
	PENDING_ORDER_STATUS_LABELS,
} from "@/constants/member-portfolio";
import { ActivityRowShell } from "./activity-row-shell";

type Props = {
	order: PendingOrder;
	onPress?: (order: PendingOrder) => void;
};

const DEFAULT_STATUS = "processing";

export function PendingActivityRow({ order, onPress }: Props) {
	const rawStatus = String(order.statusText ?? "").toLowerCase().replace(/\s+/g, "_") || DEFAULT_STATUS;
	const label = order.isAwaitingUnitsAllocation ? 'Waiting for units allocation' : PENDING_ORDER_STATUS_LABELS[rawStatus] ?? String(order.statusText ?? "Processing");
	const style = PENDING_ORDER_STATUS_BADGE[rawStatus] ?? PENDING_ORDER_STATUS_BADGE[DEFAULT_STATUS];

	const isRedemption = String(order.investmentType ?? "").toLowerCase().includes("redemption");
	const subtitle = `${isRedemption ? "Redemption" : "Buy order"} · placed ${formatDay(order.date)}`;

	return (
		<ActivityRowShell
			icon="clock-outline"
			iconBg="#fef3c7"
			iconColor="#b45309"
			title={order.fundName}
			subtitle={order.isAwaitingUnitsAllocation ? scheduledProcessingText(order.scheduledOn) : subtitle}
			amount={order.amount}
			statusLabel={label}
			statusStyle={style}
			onPress={onPress ? () => onPress(order) : undefined}
		/>
	);
}

function formatDay(dateStr?: string) {
	if (!dateStr) return "recently";
	const date = new Date(dateStr);
	return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}
