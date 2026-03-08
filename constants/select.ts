import { SIP_FREQUENCY } from "@/constants/fund"

const EMPLOYMENT_STATUS = {
	EMPLOYED: "employed",
	NOT_EMPLOYED: "not_employed"
}

const OCCUPATION = {
    BUSINESS: "business",
    PROFESSIONAL: "professional",
    RETIRED: "retired",
    HOUSE_WIFE: "house_wife",
    STUDENT: "student",
    PUBLIC_SECTOR_SERVICE: "public_sector_service",
    PRIVATE_SECTOR_SERVICE: "private_sector_service",
    GOVERNMENT_SERVICE: "government_service",
    AGRICULTURE: "agriculture",
    OTHERS: "others",
    DOCTOR: "doctor",
    FOREX_DEALER: "forex_dealer",
    SERVICE: "service"
} as const

const WEALTH_SOURCE = {
    SALARY: "salary",
    BUSINESS: "business",
    GIFT: "gift",
    ANCESTRAL_PROPERTY: "ancestral_property",
    RENTAL_INCOME: "rental_income",
    PRIZE_MONEY: "prize_money",
    ROYALTY: "royalty",
    OTHERS: "others"
} as const

const INCOME_SLAB = {
    UPTO_1_LAKH: "upto_1lakh",
    ABOVE_1_LAKH_UPTO_5_LAKH: "above_1lakh_upto_5lakh",
    ABOVE_5_LAKH_UPTO_10_LAKH: "above_5lakh_upto_10lakh",
    ABOVE_10_LAKH_UPTO_25_LAKH: "above_10lakh_upto_25lakh",
    ABOVE_25_LAKH_UPTO_1_CR: "above_25lakh_upto_1cr",
    ABOVE_1_CR: "above_1cr"
} as const

const  POLITICALLY_EXPOSED = {
    PEP_EXPOSED: "pep_exposed",
    PEP_RELATED: "pep_related",
    NOT_APPLICABLE: "not_applicable"
} as const

const EMPLOYMENT_STATUS_OPTIONS = [{name: "Employed", value: EMPLOYMENT_STATUS.EMPLOYED}, {name: "Not Employed", value: EMPLOYMENT_STATUS.NOT_EMPLOYED}]

const OCCUPATION_OPTIONS = [
	{name: "Business", value: OCCUPATION.BUSINESS},
    {name: "Professional", value: OCCUPATION.PROFESSIONAL},
    {name: "Retired", value: OCCUPATION.RETIRED},
    {name: "House Wife", value: OCCUPATION.HOUSE_WIFE},
    {name: "Student", value: OCCUPATION.STUDENT},
    {name: "Public Sector Service", value: OCCUPATION.PUBLIC_SECTOR_SERVICE},
    {name: "Private Sector Service", value: OCCUPATION.PRIVATE_SECTOR_SERVICE},
    {name: "Government Service", value: OCCUPATION.GOVERNMENT_SERVICE},
    {name: "Agriculture", value: OCCUPATION.AGRICULTURE},
    {name: "Others", value: OCCUPATION.OTHERS},
    {name: "Doctor", value: OCCUPATION.DOCTOR},
    {name: "Forex Dealer", value: OCCUPATION.FOREX_DEALER},
    {name: "Service", value: OCCUPATION.SERVICE}
]

const WEALTH_SOURCE_OPTIONS = [
    {name: "Salary", value: WEALTH_SOURCE.SALARY},
    {name: "Business", value: WEALTH_SOURCE.BUSINESS},
    {name: "Gift", value: WEALTH_SOURCE.GIFT},
    {name: "Ancestral Property", value: WEALTH_SOURCE.ANCESTRAL_PROPERTY},
    {name: "Rental Income", value: WEALTH_SOURCE.RENTAL_INCOME},
    {name: "Prize Money", value: WEALTH_SOURCE.PRIZE_MONEY},
    {name: "Royalty", value: WEALTH_SOURCE.ROYALTY},
    {name: "Others", value: WEALTH_SOURCE.OTHERS}
]

const INCOME_SLAB_OPTIONS = [
    {name: "Up to ₹1 Lakh", value: INCOME_SLAB.UPTO_1_LAKH},
    {name: "Above ₹1 Lakh up to ₹5 Lakh", value: INCOME_SLAB.ABOVE_1_LAKH_UPTO_5_LAKH},
    {name: "Above ₹5 Lakh up to ₹10 Lakh", value: INCOME_SLAB.ABOVE_5_LAKH_UPTO_10_LAKH},
    {name: "Above ₹10 Lakh up to ₹25 Lakh", value: INCOME_SLAB.ABOVE_10_LAKH_UPTO_25_LAKH},
    {name: "Above ₹25 Lakh up to ₹1 Cr", value: INCOME_SLAB.ABOVE_25_LAKH_UPTO_1_CR},
    {name: "Above ₹1 Cr", value: INCOME_SLAB.ABOVE_1_CR}
]

const POLITICALLY_EXPOSED_OPTIONS = [
    {name: "Politically Exposed Person", value: POLITICALLY_EXPOSED.PEP_EXPOSED},
    {name: "Politically Related Person", value: POLITICALLY_EXPOSED.PEP_RELATED},
    {name: "Not Applicable", value: POLITICALLY_EXPOSED.NOT_APPLICABLE}
]

const SIP_FREQUENCY_OPTIONS = [
    {name: "Daily", value: SIP_FREQUENCY.DAILY}, {name: "Weekly", value: SIP_FREQUENCY.DAY_IN_A_WEEK},
    {name: "Four Times a Month", value: SIP_FREQUENCY.FOUR_TIMES_A_MONTH}, {name: "Once every 15 days", value: SIP_FREQUENCY.DAY_IN_A_FORTNIGHT},
    {name: "Twice a Month", value: SIP_FREQUENCY.TWICE_A_MONTH}, {name: "Monthly", value: SIP_FREQUENCY.MONTHLY},
    {name: "Quaterly", value: SIP_FREQUENCY.QUARTERLY}, {name: "Half Yearly", value: SIP_FREQUENCY.HALF_YEARLY},
    {name: "Yearly", value: SIP_FREQUENCY.YEARLY}, {name: "Sporadic", value: SIP_FREQUENCY.SPORADIC}
]

export {
    EMPLOYMENT_STATUS,
    OCCUPATION, INCOME_SLAB, WEALTH_SOURCE, POLITICALLY_EXPOSED, SIP_FREQUENCY_OPTIONS,
    EMPLOYMENT_STATUS_OPTIONS, OCCUPATION_OPTIONS, INCOME_SLAB_OPTIONS, WEALTH_SOURCE_OPTIONS, POLITICALLY_EXPOSED_OPTIONS
}