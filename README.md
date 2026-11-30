# Anubhav — A lifetime of experience. Preserved.

**Scaler × Wispr Flow — Build for Bharat Hackathon** · **Category: Inclusive Education**

Anubhav is a multilingual, voice-first AI platform that captures, structures, preserves, and transfers lived human expertise through guided voice conversations.

> **Most AI tools answer questions using what is already on the internet. Anubhav flips the direction: AI interviews humans to capture practical knowledge that AI itself does not possess.**

![Anubhav homepage with rotating personal, cultural, and professional knowledge showcase](docs/screenshots/homepage.png)

---

## The Problem: Disappearing Human Knowledge

Every day, irreplaceable human wisdom vanishes without ever being written down:

- **Grandparents** carry decades of family recipes, seasonal techniques, remedies, and oral histories that rarely survive typed documentation.
- **Traditional artisans** hold tactile mastery—how warp tension feels under a palm or when clay is ready to turn—that exists in muscle memory and local idioms, not textbooks.
- **Experienced technicians and workers** retire with unwritten troubleshooting habits, machine-sound cues, and shift-handover instincts that younger colleagues struggle to relearn from scratch.

Typed forms, English-only software, and complex publishing tools lock out the very people who hold this lifetime of experience. When they cannot share naturally in their own voice and language, society loses knowledge across generations.

---

## Our Solution

Anubhav gives anyone—regardless of typing fluency or English proficiency—a calm, conversational space to preserve what they know simply by speaking.

- **Voice-First Capture**: Experts answer one thoughtful question at a time in **English**, **Hindi (हिन्दी)**, **Telugu (తెలుగు)**, or **Tamil (தமிழ்)**.
- **Adaptive AI Interviewer**: Gemini listens to each spoken response, preserves domain terms and code-switching, and asks relevant follow-up questions to uncover details beginners often miss.
- **Human-in-the-Loop Verification**: Before anything enters the library, the expert reviews the structured knowledge document, listens to their original audio, and can **correct details by voice**.
- **Interactive Knowledge Hub**: Learners browse preserved records and ask **typed or spoken questions**—receiving grounded answers strictly cited from the expert’s words and original interview turns, or a clear notice when a detail was never captured.

---

## Core Differentiator

| Traditional AI | Anubhav |
| --- | --- |
| Learners prompt AI for generic web knowledge | **AI interviews humans** to elicit undocumented lived experience |
| Encourages fluent, invented gap-filling | **Flags missing or unconfirmed details** explicitly instead of guessing |
| Discards raw human voice after transcription | **Preserves original voice clips** alongside transcripts and citations |
| Assumes English typing | **Multilingual voice-first** workflow in English, Hindi, Telugu, and Tamil |

---

## Real-World Knowledge Applications

Anubhav organizes human expertise into three complementary pillars:

1. **Personal Knowledge** — Family recipes (such as traditional Andhra mango pickle), home remedies, terrace gardening lessons, and family oral histories passed down across generations.
2. **Cultural Knowledge** — Traditional handloom weaving, clay pottery, Kalamkari natural dyeing, folk arts, and regional craftsmanship threatened by generational gaps.
3. **Professional Knowledge** — Textile mill machine maintenance, carpentry joinery, hotel kitchen pacing, tailoring fit intuition, and pre-retirement employee handover routines.

---

## How It Works

```text
Speak ──▶ AI Interview ──▶ Structure ──▶ Review ──▶ Preserve ──▶ Learn
```

1. **Speak**: Select **English**, **Hindi**, **Telugu**, or **Tamil**, confirm consent, and record one spoken response at a time with pause, resume, and playback preview.
2. **AI Interview**: Gemini transcribes the recording faithfully (preserving names, numbers, and natural code-switching) and asks a contextual follow-up question read aloud where supported.
3. **Structure**: Once finished, Anubhav synthesizes the transcript into topic-specific sections, practical **Expert insights**, and explicit **Missing or unconfirmed** items.
4. **Review**: The contributor edits metadata, inspects the structured document and original audio clips, and optionally uses **Correct by voice** to revise the draft.
5. **Preserve**: Only expert-confirmed records (**Confirm and save**) are published to the persistent SQLite-backed library alongside their original audio clips.
6. **Learn**: Learners search and filter the **Knowledge Hub** and ask text or voice questions in any supported language—answered strictly from the preserved record with verbatim quotes and turn citations.

---

## Multilingual Support

Anubhav supports the same end-to-end interview, correction, and learner Q&A workflow across four languages:

| Language | Script | Capture & Interview | Voice Q&A & Narration |
| --- | --- | --- | --- |
| **English** | Latin (`en-IN`) | ✅ | ✅ |
| **Hindi** | हिन्दी (`hi-IN`) | ✅ | ✅ |
| **Telugu** | తెలుగు (`te-IN`) | ✅ | ✅ |
| **Tamil** | தமிழ் (`ta-IN`) | ✅ | ✅ |

Cross-language Q&A is supported when Gemini is configured: a learner can ask a question in English (or Hindi, Telugu, or Tamil) against a record originally captured in another language and receive a grounded answer with original-text citations.

---

## Key Implemented Features

- **Rotating Hero Showcase & Synchronized Audio Card**: The homepage hero cycles through Personal, Cultural, and Professional knowledge scenes with a 400ms crossfade, subtle slide indicator dots, `prefers-reduced-motion` support, and a synchronized floating sample conversation card powered by local browser speech synthesis (zero Gemini API credits consumed).
- **Resilient Voice Recorder**: Browser `MediaRecorder` capture with live Web Audio level meter, pause/resume, playback check before upload, 8 MiB per-clip limit, and automatic retry retention if a network request fails.
- **Idempotent Draft & Revision Persistence**: Live interviews (`live-<uuid>`) persist every accepted turn and audio file atomically in SQLite with optimistic revision locking (`409` conflict checks) and `requestId` idempotency so page refreshes never lose progress.
- **Voice Corrections**: Contributors can record spoken corrections on `/review` to regenerate and verify the entire structured document before publishing.
- **Grounded Interactive Knowledge Hub (`/library` & `/library/[id]`)**:
  - Search and category filtering across **15 built-in illustrative sample records** plus all expert-confirmed live records.
  - Typed or voice learner questions with server-verified `turnNumbers`, `sectionTitles`, and verbatim `evidenceQuote` matching.
  - Explicit acknowledgment in the learner’s chosen language whenever requested information was not captured.
- **Offline / Zero-Key Ready Mode**: Runs out of the box without credentials or an `.env` file—supporting the full `/capture?mode=sample` walkthrough, the 15-record Knowledge Library, prepared demonstration Q&A, and a tab-only local recorder.

---

## Product Screenshots

> All screenshots below were captured from a clean local instance using built-in illustrative sample records (no API keys, credentials, or private recordings).

### 1. Homepage & Synchronized Hero Showcase
![Homepage hero with rotating knowledge showcase and synchronized sample conversation card](docs/screenshots/homepage.png)

### 2. Guided Voice Interview (`/capture?mode=sample`)
![Guided voice interview showing interviewer prompt, scripted sample response, and transcript panel](docs/screenshots/voice-interview.png)

### 3. Structured Knowledge Review & Voice Corrections (`/review`)
![Structured knowledge review document with turn-level source citations](docs/screenshots/knowledge-review.png)

![Expert insights, missing information callout, original audio accordion, and Confirm and save actions](docs/screenshots/knowledge-review-actions.png)

### 4. Knowledge Hub (`/library`)
![Knowledge Library with search, category filters, and sample knowledge cards](docs/screenshots/knowledge-hub.png)

### 5. Interactive Q&A (`/library/traditional-handloom-weaving`)
![Ask about this knowledge section showing suggested questions, voice question toggle, and grounded demonstration answer](docs/screenshots/interactive-qa.png)

---

## Social Impact & Future Vision

### Social Impact
- **Preserves Generational Wisdom**: Captures family traditions, regional crafts, and oral heritage before they disappear.
- **Lowers Digital Barriers**: Enables elders, rural artisans, and frontline technicians to contribute effortlessly by speaking in familiar languages.
- **Accelerates Vocational Onboarding**: Helps workshops, small manufacturers, and community guilds transfer practical troubleshooting knowledge to younger workers.

### Future Vision
- **Expanded Indian Language Coverage**: Support for Marathi, Bengali, Kannada, Malayalam, Gujarati, Punjabi, Odia, and regional dialects.
- **Community & Institutional Collections**: Shared workspace libraries for polytechnics, craft clusters, hospitals, and municipal teams with role-based moderation.
- **Multi-Modal Capture**: Optional step-by-step photos or short clips paired with voice explanations of physical tools and techniques.
- **Offline Sync for Low-Connectivity Regions**: Local-first queuing that syncs recorded interviews automatically when connectivity returns.

---

## Technology Stack

- **Frontend & App Framework**: Next.js `16.4.6` (App Router, `output: "standalone"`), React `19.2.0`, TypeScript `5.9.3`
- **Styling & Icons**: Custom editorial CSS + Tailwind CSS `v4`, `lucide-react`, locally bundled `@fontsource-variable/plus-jakarta-sans`
- **AI SDK**: `@google/genai` (`^3.6.1`) using the Gemini Developer API (`v1beta`)
- **Storage**: Built-in Node.js `node:sqlite` (`DatabaseSync`, WAL mode) and local filesystem audio storage (`data/audio/`)
- **Browser Voice**: `MediaRecorder` + `AudioContext` level meter, plus local `window.speechSynthesis` fallback
- **Containerization**: Multi-stage `Dockerfile` (`node:24-bookworm-slim`, non-root `node` user) and `docker-compose.yml`

---

## Start Locally

Use **Node.js 24 LTS** and **npm** (the app uses built-in `node:sqlite`).

```sh
npm ci
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000). If port `3000` is occupied, run `npm run dev -- --hostname 127.0.0.1 --port 3001` and open [http://127.0.0.1:3001](http://127.0.0.1:3001).

---

## Start with Docker

Use **Docker Compose 2.24** or newer (supports optional `env_file` entries).

```sh
docker compose up --build
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000) (or [http://localhost:3000](http://localhost:3000) if port `3000` is unused on IPv6). On a fresh checkout, `docker compose up` builds the image automatically. The standalone server listens on `0.0.0.0:3000` inside the container, and Compose publishes it on `127.0.0.1:3000`. The named volume `anubhav-data` persists the SQLite database and original audio files across container replacements. Stop it with `docker compose down`; keep the volume to retain your library.

Neither local nor Docker startup requires credentials, an environment file, or an external database service. The sample interview, 15-record Knowledge Library, and tab-only recorder work without Gemini, and previously confirmed records and original recordings remain readable offline.

---

## Enable Gemini on the Free Tier

1. In [Google AI Studio Projects](https://aistudio.google.com/projects), check the **Billing Tier** for the exact project that owns your key. Use a free-tier project—a model appearing in the API catalog does not establish the project’s billing tier.
2. Copy [.env.example](.env.example) to `.env.local` if it does not already exist. Set `GEMINI_API_KEY` there and set `GEMINI_FREE_TIER_CONFIRMED=true` after verifying the project. Recheck the tier whenever replacing the key or changing billing.
3. Restart the dev server, or rerun `docker compose up -d` to reload the container configuration.

The server uses the official `@google/genai` SDK with the Gemini Developer API’s `v1beta` catalog. It intersects the current key’s models offering `generateContent` with a short allowlist of models documented for free-tier standard requests:
- **Text / audio understanding**: `gemini-3.5-flash-lite` (fallback: `gemini-3.1-flash-lite`)
- **Speech generation**: `gemini-3.8-flash-lite-tts` (fallback: `gemini-2.5-flash-preview-tts`)

Quota or access errors are surfaced clearly to the user. Anubhav does not upgrade projects, change billing, buy credits, or switch to paid-only models. Google determines eligibility and provider quotas. See [Gemini API Pricing](https://ai.google.dev/gemini-api/docs/pricing) and [Billing Tiers](https://ai.google.dev/gemini-api/docs/billing).

---

## Privacy, Usage Limits & Prototype Limitations

- **Storage & Privacy**:
  - `data/anubhav.sqlite` stores interview revisions, draft/confirmed stage, transcripts, structured documents, audio references, and generation timestamps.
  - Original accepted interview and correction clips are stored under `data/audio/` with server-generated UUID filenames and `0600` file permissions (`0700` directory permissions). Learner voice questions are transcribed for their answer and are not added to the original interview.
  - Unconfirmed drafts stay hidden from `/library`; tab-only local recordings and Q&A threads stay in React memory until reload or close.
  - Same-origin checks (`origin` vs `host` and `sec-fetch-site`) protect mutation routes, and responses return `Cache-Control: no-store`.
- **External AI Processing**:
  - Live requests send the necessary audio, text, and interview context to Google only after explicit user consent in the live workflow. Google states that free-tier content may be used to improve its products.
- **Usage Caps & Guardrails**:
  - Application-wide limits default to **10 generation attempts per rolling minute and 60 per rolling 24 hours**. Atomic SQLite reservations survive server restarts and count unsuccessful attempts too. Speech, transcription, structuring, corrections, and Q&A share these limits, and the SDK is configured with `attempts: 1` (no automatic retries). Lower limits via `ANUBHAV_MINUTE_LIMIT` and `ANUBHAV_DAILY_LIMIT` (set `0` to pause generation).
  - Clips are capped at **8 MiB**, and live interviews accept up to **12 responses** (plus up to 8 voice corrections). Optimistic revision checks prevent stale tabs from overwriting newer drafts.
- **Current Prototype Limitations**:
  - Designed for trusted local or single-host use without user authentication/accounts (confirmed records in SQLite are visible in the shared local library).
  - Microphone capture requires `localhost` (`127.0.0.1`) or HTTPS with browser microphone permission; spoken output depends on browser autoplay policies and device voices when Gemini TTS is not active.
  - Built-in local allowances do not predict Google’s upstream quota or enforce Google Cloud billing settings.
- **Repository Hygiene**:
  - `.gitignore` and `.dockerignore` exclude environment files (`.env*` except `.env.example`), SQLite database files, and private audio recordings. Compose passes optional runtime credentials only via `.env.local`. Back up the full `data/` directory or `anubhav-data` volume while the server is stopped to preserve both records and audio.

---

## Verification Checks

```sh
npm run typecheck
npm run lint
npm run build
```

All editorial illustrations and fonts are bundled locally. See [Image credits and prompts](public/images/CREDITS.md).
