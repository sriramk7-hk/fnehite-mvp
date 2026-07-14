export const MEMBER_TAB = {
	OVERVIEW: "overview",
	PORTFOLIO: "portfolio",
	GOALS: "goals",
	MEMORIES: "memories",
} as const;

export const ACTIVITY_TAB = {
	PENDING: "pending",
	SIPS: "sips",
	TRANSACTIONS: "transactions",
} as const;

export const MEMBER_ACTION = {
	ADD_INVESTMENT: "add_investment",
	ADD_GOALS: "add_goals",
	ADD_MEMORIES: "add_memories",
	GIFT_FUNDS: "gift_funds",
} as const;

export const GOAL_STATUS = {
	ON_TRACK: "on_track",
	BEHIND: "behind",
	ACHIEVED: "achieved",
	OVERDUE: "overdue",
	CANCELLED: "cancelled",
} as const;

export type MemberTabValue = (typeof MEMBER_TAB)[keyof typeof MEMBER_TAB];
export type ActivityTabValue = (typeof ACTIVITY_TAB)[keyof typeof ACTIVITY_TAB];
export type MemberActionValue = (typeof MEMBER_ACTION)[keyof typeof MEMBER_ACTION];
export type GoalStatusValue = (typeof GOAL_STATUS)[keyof typeof GOAL_STATUS];
