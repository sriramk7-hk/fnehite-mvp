const LOCAL = "192.168.1.141"
const PROD = "api.finhite.com"
const TARGET = "LOCAL" // LOCAL || PROD
const IS_LOCAL = TARGET === "LOCAL"
const PORT = IS_LOCAL ? "3000" : ""
const DOMAIN = IS_LOCAL ? LOCAL : PROD
const HTTP_PREFIX = IS_LOCAL ? "http://" : "https://"

const API_VI = "api/v1"

const BASE_URL = `${HTTP_PREFIX}${DOMAIN}${IS_LOCAL ? `:${PORT}` : ""}/`

// ASYNC STORAGE KEYS
const AUTH_TOKEN = "AUTH_TOKEN"
const REFRESH_TOKEN = "REFRESH_TOKEN"

const TIME_OUT_MESSAGE = 3000

export default { BASE_URL, AUTH_TOKEN, API_VI, TIME_OUT_MESSAGE, REFRESH_TOKEN }
