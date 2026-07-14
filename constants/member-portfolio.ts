import { Gift, Goal, Image as ImageIcon, Plus } from "lucide-react-native";
import type { LucideIcon } from "lucide-react-native";
import {
	ACTIVITY_TAB,
	GOAL_STATUS,
	MEMBER_ACTION,
	MEMBER_TAB,
	type ActivityTabValue,
	type GoalStatusValue,
	type MemberActionValue,
	type MemberTabValue,
} from "@/enums/member-portfolio";
import { TRANSACTION_STATUS } from "@/constants/transaction";
import { SIP_PLAN_STATUS } from "@/enums/funds";

export const MEMBER_TAB_ITEMS: { label: string; value: MemberTabValue }[] = [
	{ label: "Overview", value: MEMBER_TAB.OVERVIEW },
	{ label: "Portfolio", value: MEMBER_TAB.PORTFOLIO },
	{ label: "Goals", value: MEMBER_TAB.GOALS },
	{ label: "Memories", value: MEMBER_TAB.MEMORIES },
];

export const ACTIVITY_TAB_ITEMS: { label: string; value: ActivityTabValue }[] = [
	{ label: "Pending", value: ACTIVITY_TAB.PENDING },
	{ label: "SIPs", value: ACTIVITY_TAB.SIPS },
	{ label: "Transactions", value: ACTIVITY_TAB.TRANSACTIONS },
];

export type MemberActionTile = {
	key: MemberActionValue;
	label: string;
	icon: LucideIcon;
	iconColor: string;
	tileBg: string;
};

export const MEMBER_ACTION_TILES: MemberActionTile[] = [
	{
		key: MEMBER_ACTION.ADD_INVESTMENT,
		label: "Add Investment",
		icon: Plus,
		iconColor: "#0ea5e9",
		tileBg: "#e0f2fe",
	},
	{
		key: MEMBER_ACTION.ADD_GOALS,
		label: "Add Goals",
		icon: Goal,
		iconColor: "#f59e0b",
		tileBg: "#fef3c7",
	},
	{
		key: MEMBER_ACTION.ADD_MEMORIES,
		label: "Add Memories",
		icon: ImageIcon,
		iconColor: "#a855f7",
		tileBg: "#f3e8ff",
	},
	{
		key: MEMBER_ACTION.GIFT_FUNDS,
		label: "Gift Funds",
		icon: Gift,
		iconColor: "#10b981",
		tileBg: "#d1fae5",
	},
];

export const GOAL_STATUS_LABELS: Record<GoalStatusValue, string> = {
	[GOAL_STATUS.ON_TRACK]: "On track",
	[GOAL_STATUS.BEHIND]: "Behind",
	[GOAL_STATUS.ACHIEVED]: "Achieved",
	[GOAL_STATUS.OVERDUE]: "Overdue",
	[GOAL_STATUS.CANCELLED]: "Cancelled",
};

export type BadgeStyle = { bg: string; fg: string };

export const GOAL_STATUS_BADGE: Record<GoalStatusValue, BadgeStyle> = {
	[GOAL_STATUS.ON_TRACK]: { bg: "#d1fae5", fg: "#047857" },
	[GOAL_STATUS.BEHIND]: { bg: "#fef3c7", fg: "#b45309" },
	[GOAL_STATUS.ACHIEVED]: { bg: "#d1fae5", fg: "#047857" },
	[GOAL_STATUS.OVERDUE]: { bg: "#fee2e2", fg: "#b91c1c" },
	[GOAL_STATUS.CANCELLED]: { bg: "#f1f5f9", fg: "#475569" },
};

export const PENDING_ORDER_STATUS_LABELS: Record<string, string> = {
	processing: "Processing",
	awaiting_nav: "Awaiting NAV",
	failed: "Failed",
	pending: "Pending",
};

export const PENDING_ORDER_STATUS_BADGE: Record<string, BadgeStyle> = {
	processing: { bg: "#fef3c7", fg: "#b45309" },
	awaiting_nav: { bg: "#fef3c7", fg: "#b45309" },
	failed: { bg: "#fee2e2", fg: "#b91c1c" },
	pending: { bg: "#e0f2fe", fg: "#0369a1" },
};

export const SIP_STATUS_LABELS: Record<string, string> = {
	[SIP_PLAN_STATUS.ACTIVE]: "Active",
	[SIP_PLAN_STATUS.CANCELLED]: "Cancelled",
	[SIP_PLAN_STATUS.COMPLETED]: "Completed",
	[SIP_PLAN_STATUS.FAILED]: "Failed",
	paused: "Paused",
};

export const SIP_STATUS_BADGE: Record<string, BadgeStyle> = {
	[SIP_PLAN_STATUS.ACTIVE]: { bg: "#d1fae5", fg: "#047857" },
	[SIP_PLAN_STATUS.CANCELLED]: { bg: "#f1f5f9", fg: "#475569" },
	[SIP_PLAN_STATUS.COMPLETED]: { bg: "#e0e7ff", fg: "#3730a3" },
	[SIP_PLAN_STATUS.FAILED]: { bg: "#fee2e2", fg: "#b91c1c" },
	paused: { bg: "#fee2e2", fg: "#b91c1c" },
};

export const TRANSACTION_STATUS_LABELS: Record<string, string> = {
	[TRANSACTION_STATUS.SUCCESS]: "Completed",
	[TRANSACTION_STATUS.FAILED]: "Failed",
	[TRANSACTION_STATUS.PENDING]: "Pending",
	[TRANSACTION_STATUS.CANCELLED]: "Cancelled",
};

export const TRANSACTION_STATUS_BADGE: Record<string, BadgeStyle> = {
	[TRANSACTION_STATUS.SUCCESS]: { bg: "#d1fae5", fg: "#047857" },
	[TRANSACTION_STATUS.FAILED]: { bg: "#fee2e2", fg: "#b91c1c" },
	[TRANSACTION_STATUS.PENDING]: { bg: "#fef3c7", fg: "#b45309" },
	[TRANSACTION_STATUS.CANCELLED]: { bg: "#f1f5f9", fg: "#475569" },
};

export const FUND_ACCENT_COLORS = [
	"#059669",
	"#1d4ed8",
	"#dc2626",
	"#d97706",
	"#7c3aed",
	"#0891b2",
];

export const TOP_HOLDINGS_PREVIEW_COUNT = 3;

export const MEMORIES_PREVIEW_COUNT = 4;

export const GOALS_PREVIEW_COUNT = 3;

export const ACTIVITY_PREVIEW_COUNT = 5;

export const LIST_PAGE_SIZE = 15;
