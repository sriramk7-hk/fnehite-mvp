import { SIP_FREQUENCY } from '@/enums/funds';

const SIP = "SIP"
const LUMPSUM = "LUMPSUM"
const PREMADE = "PREMADE"

const ORDER_TYPE = {
    SIP: SIP, LUMPSUM: LUMPSUM, PREMADE: PREMADE
} as const

const NATURE_OF_ADDRESS = {
    RESIDENTIAL: "residential",
    BUSINESS: "business_location",
    REGISTERED_OFFICE: "registered_office",
} as const;

export { SIP_FREQUENCY, SIP, LUMPSUM, PREMADE, ORDER_TYPE, NATURE_OF_ADDRESS }