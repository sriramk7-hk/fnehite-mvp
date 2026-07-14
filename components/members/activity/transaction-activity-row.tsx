import type { TransactionRow } from "@/components/transaction/transaction-status-list";
import { TRANSACTION_STATUS } from "@/constants/transaction";
import {
	TRANSACTION_STATUS_BADGE,
	TRANSACTION_STATUS_LABELS,
} from "@/constants/member-portfolio";
import { ActivityRowShell } from "./activity-row-shell";

type Props = {
	transaction: TransactionRow;
	onPress?: (transaction: TransactionRow) => void;
};

export function TransactionActivityRow({ transaction, onPress }: Props) {
	const status = String(transaction.status ?? TRANSACTION_STATUS.SUCCESS);
	const label = TRANSACTION_STATUS_LABELS[status] ?? "Completed";
	const style = TRANSACTION_STATUS_BADGE[status] ?? TRANSACTION_STATUS_BADGE[TRANSACTION_STATUS.SUCCESS];
	const subtitle = buildSubtitle(transaction);

	return (
		<ActivityRowShell
			icon={status === TRANSACTION_STATUS.FAILED ? "close-circle-outline" : "check-circle-outline"}
			iconBg={status === TRANSACTION_STATUS.FAILED ? "#fee2e2" : "#d1fae5"}
			iconColor={status === TRANSACTION_STATUS.FAILED ? "#b91c1c" : "#047857"}
			title={transaction.title}
			subtitle={subtitle}
			amount={transaction.amount ?? 0}
			statusLabel={label}
			statusStyle={style}
			onPress={onPress ? () => onPress(transaction) : undefined}
		/>
	);
}

function buildSubtitle(t: TransactionRow) {
	const dateLabel = t.date
		? new Date(t.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })
		: "";
	if (t.subtitle) return dateLabel ? `${t.subtitle} · ${dateLabel}` : t.subtitle;
	return dateLabel;
}
