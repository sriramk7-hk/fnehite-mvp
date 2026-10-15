import { SIP, LUMPSUM } from "./fund"
import { NATURE_OF_ADDRESS } from "./fund"

const INVESTMENT_OPTIONS = {
    SIP: SIP, LUMPSUM: LUMPSUM
} as const

const ADDRESS_NATURE = [
    { name: "Residential", value: NATURE_OF_ADDRESS.RESIDENTIAL },
    { name: "Business", value: NATURE_OF_ADDRESS.BUSINESS },
    { name: "Registered Office", value: NATURE_OF_ADDRESS.REGISTERED_OFFICE }
]

export { INVESTMENT_OPTIONS, ADDRESS_NATURE }
export type InvestmentOption = (typeof INVESTMENT_OPTIONS)[keyof typeof INVESTMENT_OPTIONS];
