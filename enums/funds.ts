const FUND_PACKAGE = {
	INDIVIDUAL: "individual",
	BUNDLE: "bundle",
} as const;

const FUND_TYPE = {
	REGULAR: "regular",
	DIRECT: "direct",
} as const;

const FUND_OPTION = {
	GROWTH: "growth",
	BONUS: "bonus",
	IDCW: "idcw",
	IDCW_DAILY: "idcw_daily",
	IDCW_WEEKLY: "idcw_weekly",
	IDCW_MONTHLY: "idcw_monthly",
	IDCW_FORT_NIGHT: "idcw_fortnightly",
	IDCW_QUATERLY: "idcw_quarterly",
	IDCW_HALF_YEARLY: "idcw_half_yearly",
	IDCW_ANNUAL: "idcw_annual",
	IDCW_FLEXI: "idcw_flexi",
} as const;

const IDCW_OPTION = {
	REINVESTMENT: "reinvestment",
	PAYOUT: "payout",
} as const;

const TRANSACTION_TYPE = {
	LUMPSUM: "lumpsum",
	WITHDRAWAL: "withdrawal",
	SIP: "sip",
} as const;

const SIP_FREQUENCY = {
	DAILY: "daily",
	DAY_IN_A_WEEK: "day_in_a_week",
	FOUR_TIMES_A_MONTH: "four_times_a_month",
	DAY_IN_A_FORTNIGHT: "day_in_a_fortnight",
	TWICE_A_MONTH: "twice_a_month",
	MONTHLY: "monthly",
	QUARTERLY: "quarterly",
	HALF_YEARLY: "half_yearly",
	YEARLY: "yearly",
	SPORADIC: "sporadic",
} as const;

const FUND_CATEGORY = {
	EQUITY: "equity",
	HYBRID: "hybrid",
	DEBT: "debt",
	LIQUID: "liquid",
	SOLUTION_ORIENTED: "solution_oriented",
	OTHER: "other",
} as const;

const FUND_SUB_CATEGORY = {
	LARGE_CAP: "large_cap",
	MID_CAP: "mid_cap",
	SMALL_CAP: "small_cap",
	LARGE_AND_MID_CAP: "large_and_mid_cap",
	FLEXI_CAP: "flexi_cap",
	MULTI_CAP: "multi_cap",
	SECTORAL_THEMATIC: "sectoral_thematic",
	INDEX_PASSIVE: "index_passive",
	ELSS: "elss",
	MULTI_ASSET: "multi_asset",
	EQUITY_HYBRID: "equity_hybrid",
	INFRASTRUCTURE: "infrastructure",
	PSU: "psu",
} as const;

const MUTUAL_FUNDS_ANALYTICS_TIMELINE = {
	FIVE_YEAR: "5_year",
	ONE_YEAR: "1_year",
	SIX_MONTH: "6_month",
	ONE_MONTH: "1_month",
	ONE_WEEK: "1_week",
} as const;

const SIP_PLAN_STATUS = {
	CREATED: "created",
	ACTIVE: "active",
	CANCELLED: "cancelled",
	COMPLETED: "completed",
	FAILED: "failed",
	REVIEW_COMPLETED: "review_completed",
	CONFIRMED: "confirmed",
	SUBMITTED: "submitted",
} as const;

const SIP_CANCELLATION_CODE = {
	AMOUNT_NOT_AVAILABLE: "amount_not_available",
	INVESTMENT_RETURNS_NOT_AS_EXPECTED: "investment_returns_not_as_expected",
	EXIT_LOAD_NOT_AS_EXPECTED: "exit_load_not_as_expected",
	SWITCH_TO_OTHER_SCHEME: "switch_to_other_scheme",
	FUND_MANAGER_CHANGED: "fund_manager_changed",
	INVESTMENT_GOAL_COMPLETE: "investment_goal_complete",
	MANDATE_NOT_READY: "mandate_not_ready",
	INVEST_LATER: "invest_later",
	CUSTOMER_SUPPORT_NOT_SATISFACTORY: "customer_support_not_satisfactory",
	AMC_SUPPORT_NOT_SATISFACTORY: "amc_support_not_satisfactory",
	CUSTOM_REASON: "custom_reason",
} as const;

export type FundCategoryValue = (typeof FUND_CATEGORY)[keyof typeof FUND_CATEGORY];
export type FundSubCategoryValue = (typeof FUND_SUB_CATEGORY)[keyof typeof FUND_SUB_CATEGORY];
export type MutualFundsAnalyticsTimelineValue =
	(typeof MUTUAL_FUNDS_ANALYTICS_TIMELINE)[keyof typeof MUTUAL_FUNDS_ANALYTICS_TIMELINE];
export type SipPlanStatusValue = (typeof SIP_PLAN_STATUS)[keyof typeof SIP_PLAN_STATUS];
export type SipCancellationCodeValue = (typeof SIP_CANCELLATION_CODE)[keyof typeof SIP_CANCELLATION_CODE];

const SIP_CANCELLATION_CODE_LABELS: Record<SipCancellationCodeValue, string> = {
	[SIP_CANCELLATION_CODE.AMOUNT_NOT_AVAILABLE]: "I don't have the funds right now",
	[SIP_CANCELLATION_CODE.INVESTMENT_RETURNS_NOT_AS_EXPECTED]: "Returns are not as expected",
	[SIP_CANCELLATION_CODE.EXIT_LOAD_NOT_AS_EXPECTED]: "Exit load is not as expected",
	[SIP_CANCELLATION_CODE.SWITCH_TO_OTHER_SCHEME]: "Switching to another scheme",
	[SIP_CANCELLATION_CODE.FUND_MANAGER_CHANGED]: "Fund manager change",
	[SIP_CANCELLATION_CODE.INVESTMENT_GOAL_COMPLETE]: "Investment goal already met",
	[SIP_CANCELLATION_CODE.MANDATE_NOT_READY]: "Mandate is not ready",
	[SIP_CANCELLATION_CODE.INVEST_LATER]: "Want to invest later",
	[SIP_CANCELLATION_CODE.CUSTOMER_SUPPORT_NOT_SATISFACTORY]: "Distributor support not satisfactory",
	[SIP_CANCELLATION_CODE.AMC_SUPPORT_NOT_SATISFACTORY]: "AMC support not satisfactory",
	[SIP_CANCELLATION_CODE.CUSTOM_REASON]: "Other (specify reason)",
};

export {
	FUND_PACKAGE,
	FUND_CATEGORY,
	MUTUAL_FUNDS_ANALYTICS_TIMELINE,
	FUND_SUB_CATEGORY,
	FUND_TYPE,
	IDCW_OPTION,
	FUND_OPTION,
	TRANSACTION_TYPE,
	SIP_FREQUENCY,
	SIP_PLAN_STATUS,
	SIP_CANCELLATION_CODE,
	SIP_CANCELLATION_CODE_LABELS,
};

export type SipFrequencyValue = (typeof SIP_FREQUENCY)[keyof typeof SIP_FREQUENCY];
