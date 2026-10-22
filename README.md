# FINHITE — Mobile App (MVP)

Investor-facing mobile application for FINHITE, a mutual-funds investment platform. Built with Expo (React Native) and TypeScript, targeting iOS and Android.

## Stack

- **Runtime:** React Native `0.81.5`, React `19.1`, Expo SDK `~54`
- **Language:** TypeScript `~5.9`
- **Navigation:** Expo Router (file-based, typed routes)
- **UI:** Gluestack UI v3, NativeWind (Tailwind for RN), Lucide icons, Reanimated 4
- **Data:** TanStack Query (server state), Zustand (client state), Axios
- **Forms:** React Hook Form
- **Auth/Storage:** Expo Secure Store, Expo Local Authentication (biometric), Async Storage
- **Media:** Expo Image Picker / Document Picker, Blur, Linear Gradient
- **Charts:** react-native-chart-kit, react-native-svg
- **Build:** EAS Build (project id in `app.json`)

## Prerequisites

- Node.js **22.15.1**
- npm or yarn (both lockfiles are present; project defaults to yarn)
- Xcode (iOS) / Android Studio (Android) for local device builds
- Expo CLI: `npm i -g expo` (optional — `npx expo` works)
- EAS CLI for cloud builds: `npm i -g eas-cli`

## Getting started

```bash
yarn install          # or: npm install
yarn start            # expo start (dev server + QR code)
```

Open on a device:

- **Dev client (recommended):** `yarn android` or `yarn ios` (installs a native dev build; required because the project uses native modules — secure-store, local-auth, datetimepicker, etc. — that Expo Go does not bundle).
- **Web preview:** `yarn web` (limited — some native modules are stubs).

## Available scripts

| Command                | Purpose                                     |
| ---------------------- | ------------------------------------------- |
| `yarn start`           | Start Metro / Expo dev server               |
| `yarn android`         | Build & install Android dev client          |
| `yarn ios`             | Build & install iOS dev client              |
| `yarn web`             | Run web build                               |
| `yarn lint`            | Run ESLint (`eslint-config-expo`)           |
| `yarn reset-project`   | Reset boilerplate (`scripts/reset-project.js`) |

## Project layout

```
app/                     Expo Router routes (file-based)
  (auth)/                Login / register / OTP flows
  (tabs)/                Bottom-tab shell (home, portfolio, etc.)
  (investment)/          Fund browsing & purchase flows
  (mandates)/            e-Mandate / autopay setup
  (goals)/               Goal planning & tracking
  (portfolio)/           Holdings, XIRR, allocations
  (orders)/              Orders & transactions history
  (payments)/            Payment flows
  (bank-accounts)/       Bank account management
  (profile)/             KYC, PAN, profile settings
  (members)/             Family member / related-party mgmt
  (memories)/            Content / educational memories
  (cart)/                Multi-fund cart checkout
  (transaction)/         Transaction detail
api/                     Axios client wrappers per domain (auth, fund, mandates, …)
components/              Reusable UI (screens grouped by feature + shared primitives)
context/                 React Contexts: Auth, Pin, Theme, Network, Message, Layout
hooks/                   Custom hooks (biometric, OTP, verify, member portfolio, …)
stores/                  Zustand stores (cart, holdings, funds, goals, members, …)
utils/                   Formatting, storage, upload, axios wrapper, crypto, projections
constants/               Static config, theme, menu, images, transaction enums
enums/                   Shared enum definitions
types/                   Shared TS types
data/                    Local seed / static datasets
assets/                  Fonts and images (icons, splash)
scripts/                 One-off scripts (e.g. reset-project.js)
```

## Configuration

The Axios client (`utils/axios.ts`) targets the FINHITE server. Point it at your local backend (default `http://localhost:3000/api/v1`) or a deployed instance as needed. Auth tokens are persisted via Expo Secure Store; refresh handling lives in `context/AuthContext.tsx`.

App metadata (name, scheme `fnehitemvp`, bundle id `com.bornasandroiddeveloper.fnehitemvp`, EAS `projectId`) is in `app.json`. Update these before shipping under a different identity.

## Building for distribution (EAS)

Profiles are defined in `eas.json`:

```bash
eas login
eas build --profile development --platform android   # or ios
eas build --profile preview --platform android       # internal distribution
eas build --profile production --platform all        # store build (auto-increments)
```

## Notes

- Investment forms use the fund store's lumpsum or frequency-specific SIP limits.
  Holding-based entry points hydrate missing limits through the existing fund query.
  Missing limits disable investing; out-of-range input shows inline red feedback.
  Submission errors are displayed using `showMessage` and preserve the user's input.
- Run `npm run test:investment-amount` for amount and cart-error regression checks.

- Biometric prompt copy is set in the `expo-local-authentication` plugin block of `app.json`.
- Reanimated + New Architecture are enabled (`newArchEnabled: true`, React Compiler experiment on).
- The bottom-tab shell lives under `app/(tabs)/`; add tabs by creating files inside it.
- When you install a new native module, rebuild the dev client (`yarn android` / `yarn ios`) — Metro reload is not enough.
