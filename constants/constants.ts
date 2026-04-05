const CURRENCY_SYMBOL = "₹"
// Default max amount for mandates (1,00,000)
export const MANDATE_DEFAULT_MAX_AMOUNT = 100000;
const MALE = "male"
const FEMALE = "female"

const ALL = "all"

const MEMBER_ACTIONS = {
    ACTION_A: "add",
    ACTION_B: "gift",
    ACTION_C: "memories",
    ACTION_D: "goal"
}

const MUTUAL_FUNDS_ANALYTICS_TIMELINE = {
    FIVE_YEAR: "5_year",
    ONE_YEAR: "1_year",
    SIX_MONTH: "6_month",
    ONE_MONTH: "1_month",
    ONE_WEEK: "1_week",
} as const;

const R2_PUBLIC_URL = "https://pub-4ed8748dcba540e6b0a472e191cdeec6.r2.dev/"

export default { CURRENCY_SYMBOL, MALE, FEMALE, ALL, MEMBER_ACTIONS, MUTUAL_FUNDS_ANALYTICS_TIMELINE, R2_PUBLIC_URL }