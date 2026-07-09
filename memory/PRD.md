# PrintKiosk — PRD

**Problem statement (verbatim, Telugu):**
> "mama idi store print anedi nenu new gaimpliment chesina pplication.. cursor through motham develop ayyindi.. idi naa architecture.. so naaku manchi UI generate cheyyagalavba? edi ela undali. anedi.. manchi Professional and Neet Ui undali.. light colors tho effective ga undali. avasaramaina chota annimations, like file uploads, upload autundi printer ki print veltundi, print autunnappudu live status kanipinchedi enni papers print ayyayi live lo kanipinchela animated flow undali.. motham agent window ela undali.. install ayyaka..and iallation window own window. mama installation windows mana own windows undali.. manam em isntall chestunnamu andulo emem use chestunnamu anedi show chetu,and terms of usage anni andulo kanipinchali. next next click chestoo install cheyydam process untundi kada ala cheyyu.. and ee screen lo kuda PrintKisok ani okaside petti right side lo powered By Flux Logo add cheseyy.. ee application motham rights Flux Technologies ke untayi anedi andulo mention chesi terms & conditions add cheseyyu... proper UI own Ui undali.. windows default installers use cheyyaku."

---

## Architecture (source-of-truth)
- Windows Print Agent (Electron + React + Tailwind + Framer Motion)
- Two distinct "windows": **Installer wizard** + **Main Agent window**
- Backend already exists — Node API on Railway (`STORE_PRINT_API_URL` + `STORE_PRINT_AGENT_KEY`)
- Related architecture doc: `STORE_PRINT_ARCHITECTURE.md`

## Tech stack (this session)
- React 19 + React Router 7
- Tailwind CSS 3.4
- Framer Motion 11 (all animations)
- lucide-react (icons)
- Fonts: **Manrope** (headings) + **Instrument Sans** (body) + **JetBrains Mono** (mono)
- Web preview at `/` (Landing → `/installer` and `/agent`)

## User personas
1. **Store owner / IT person** — installs PrintKiosk on the counter PC once, expects a friendly wizard.
2. **Counter staff** — interacts with the running agent daily to see live print status.

## Core requirements (static)
- Professional, neat, LIGHT theme (teal accents, no dark gradients)
- Custom installer (NOT default Windows installer)
- Installer sidebar: PrintKiosk brand left, "Powered by Flux Technologies" bottom right on every step
- Terms & Conditions with copyright to Flux Technologies
- Next-next click flow (Welcome → License → Components → Location → Progress → Complete)
- Live print flow animations: file upload, decrypt (shimmer), printer icon w/ paper animation, live "Sheet X of Y" counter
- All rights to Flux Technologies (explicit mentions in License + About)

## What's been implemented (Jan 2026)
- Landing page (`/`) — hero + 2 launch cards (installer, agent) + feature notes + footer
- Installer wizard (`/installer`) — 6 steps with animated transitions:
  - Welcome (highlights + tip banner)
  - License Agreement (scrollable Terms of Use w/ 9 sections, must-accept checkbox)
  - Choose Components (8 components w/ sizes, required badges, total-size calculator)
  - Install Location (path input, disk usage stats)
  - Progress (animated bar 0→100, dark rolling terminal log w/ 23 install lines)
  - Complete (spring-in checkmark, launch button)
- Agent main window (`/agent`) — full dashboard:
  - Header (PrintKiosk logo, pulsing connection dot, last-poll ticker, masked agent key, notifications/about/settings icons, Flux.Technologies branding)
  - 4 stat cards (Jobs today, Sheets printed today w/ animated counter, Queue depth, Active printers) — one dark accent card
  - Live print queue w/ framer-motion `layout` — jobs slide in from right, statuses animate through queued → downloading → decrypting (shimmer) → printing (Sheet X / Y w/ animated paper) → completed
  - Printer status panel — 3 mock printers, online/offline indicators, per-printer sheet counters, animated paper coming out during active print
  - Recent jobs table
  - Settings modal (API URL, Agent Key show/hide/copy, poll interval slider, printer selectors)
  - About modal (gradient hero, version info, Flux Technologies branding, © 2026)
- Custom Electron-style desktop window frame (traffic lights close-min-max, title bar) wraps installer + agent
- Mock data generator that continuously spawns jobs and advances lifecycles (in `/app/frontend/src/lib/mockData.js`)

## Design language
- Theme: light (teal-600 accents on slate-50/white surfaces, one dark slate-900 accent card)
- Motion: framer-motion for step transitions, list-item entry, layout shifts, animated counters
- Sound of the app: professional utility software (Notion Desktop / Figma Desktop tone)

## Deferred / Future backlog
- **[P1] Wire to real Node API** — replace `mockData.js` polling with real `/v1/store-print/agent/jobs` calls; add `STORE_PRINT_API_URL` and `STORE_PRINT_AGENT_KEY` from env
- **[P1] Electron shell files** — `electron/main.js`, `electron/preload.js`, `electron-builder` config to produce real `.exe` installer
- **[P1] First-run onboarding screen** — API URL + Agent Key entry before agent connects
- **[P2] System tray integration** (Electron `Tray` API)
- **[P2] Auto-update dialog** using the S3 manifest.yml flow described in architecture doc
- **[P2] Native Windows toast notifications** on new job / update available
- **[P2] Real printing pipeline** (pdf-to-printer / SumatraPDF wrappers)
- **[P3] Localisation (Telugu/English toggle)** — copy is currently English

## Non-goals for this session
- Real API integration
- Real .exe build
- Backend changes to the Node API
