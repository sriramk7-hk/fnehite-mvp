const LOCAL = process.env.EXPO_PUBLIC_LOCAL_HOST || "localhost"
const PROD = "api.finhite.com"
const TARGET = "PROD" // LOCAL || PROD
const IS_LOCAL = TARGET === "LOCAL"
const PORT = IS_LOCAL ? "3000" : ""
const DOMAIN = IS_LOCAL ? LOCAL : PROD
const HTTP_PREFIX = IS_LOCAL ? "http://" : "https://"

const API_VI = "api/v1"

const BASE_URL = `${HTTP_PREFIX}${DOMAIN}${IS_LOCAL ? `:${PORT}` : ""}/`

// ASYNC STORAGE KEYS
const AUTH_TOKEN = "AUTH_TOKEN"
const REFRESH_TOKEN = "REFRESH_TOKEN"
const ONBOARDING_SEEN = "ONBOARDING_SEEN"

// PIN
const PIN_HASH_PREFIX = "pin"
const PIN_ATTEMPT_LIMIT = 5
const PIN_LENGTH = 4
const PIN_BACKGROUND_LOCK_MS = 30_000
const LAST_BACKGROUND_AT = "pin.last_background_at"

const TIME_OUT_MESSAGE = 3000

export default {
    BASE_URL,
    AUTH_TOKEN,
    API_VI,
    TIME_OUT_MESSAGE,
    REFRESH_TOKEN,
    ONBOARDING_SEEN,
    PIN_HASH_PREFIX,
    PIN_ATTEMPT_LIMIT,
    PIN_LENGTH,
    PIN_BACKGROUND_LOCK_MS,
    LAST_BACKGROUND_AT,
}
