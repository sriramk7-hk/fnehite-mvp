
const SIP = "SIP"
const LUMPSUM = "LUMPSUM"
const PREMADE = "PREMADE"

const ORDER_TYPE = {
    SIP: SIP, LUMPSUM: LUMPSUM, PREMADE: PREMADE
}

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
    SPORADIC: "sporadic"
}

const NATURE_OF_ADDRESS = {
    RESIDENTIAL: "residential",
    BUSINESS: "business_location",
    REGISTERED_OFFICE: "registered_office",
} as const;

export { SIP_FREQUENCY, SIP, LUMPSUM, PREMADE, ORDER_TYPE, NATURE_OF_ADDRESS }