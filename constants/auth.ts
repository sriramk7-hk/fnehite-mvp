const LOCAL = "192.168.1.130"
const PROD = "finhite.com"
const TARGET = "LOCAL" // LOCAL || PROD
const PORT = TARGET === "LOCAL" ? "3000" : ""
const DOMAIN = TARGET === "LOCAL" ? LOCAL : PROD
const HTTP_PREFIX = TARGET === "LOCAL" ? "http://" : "https://"

const API_VI = "api/v1"

const BASE_URL = `${HTTP_PREFIX}${DOMAIN}:${PORT}/`

// ASYNC STORAGE KEYS
const AUTH_TOKEN = "AUTH_TOKEN"
const REFRESH_TOKEN = "REFRESH_TOKEN"

const TIME_OUT_MESSAGE = 3000

export default { BASE_URL, AUTH_TOKEN, API_VI, TIME_OUT_MESSAGE, REFRESH_TOKEN }
