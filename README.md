# Anubhav

**A lifetime of experience. Preserved.**

*Speak. Preserve. Pass it on.*

Anubhav is a multilingual, voice-first AI platform designed to capture, preserve and transfer undocumented human knowledge through intelligent conversations.

Built for the **Scaler × Wispr Flow — India Runs on Voice Hackathon**, under the **Inclusive Education** category, Anubhav makes knowledge creation and learning accessible to people regardless of their language, typing ability or digital literacy.

## The Problem

Not all valuable knowledge exists in books, documents or on the internet.

A grandmother's traditional recipes, an artisan's decades of craftsmanship, a farmer's practical wisdom and an experienced technician's understanding of machinery are often preserved only in their memories.

When these individuals retire, pass away or stop practising their skills, valuable knowledge risks disappearing with them.

Traditional documentation tools require people to type, organize information and explain their expertise systematically. For many individuals, particularly older generations and skilled manual workers, these requirements create unnecessary barriers.

## Our Solution

Anubhav removes these barriers by making knowledge preservation as simple as having a conversation.

Users speak naturally in their preferred language while an intelligent AI interviewer asks relevant follow-up questions, uncovers practical insights and identifies missing details.

The conversation is then transformed into structured, searchable and interactive knowledge that can be reviewed, preserved and learned from.

## What Makes Anubhav Different?

Most AI applications allow humans to ask AI questions.

**Anubhav reverses that relationship: AI asks humans questions to capture knowledge that AI itself may not possess.**

Rather than simply transcribing speech, Anubhav actively explores human expertise through contextual follow-up questions.

The human is the expert. AI is the interviewer, organizer and facilitator.

## One Platform. Every Kind of Human Knowledge.

Anubhav is not restricted to a specific profession, industry or knowledge domain.

| Knowledge category | Applications |
|---|---|
| Personal | Family recipes, memories, life lessons, home gardening and generational wisdom |
| Cultural | Traditional craftsmanship, handloom weaving, pottery, farming practices and cultural traditions |
| Professional | Equipment knowledge, employee knowledge transfer, operational expertise, vocational skills and apprenticeship training |

All three applications use the same intelligent knowledge capture workflow.

## How It Works

1. **Speak** — Choose a preferred language and begin sharing your knowledge.
2. **Discover** — AI conducts an adaptive interview, asking thoughtful follow-up questions.
3. **Structure** — Conversations are transformed into organized guides, recipes, manuals, lessons or procedures.
4. **Review** — The knowledge holder reviews and corrects the captured information.
5. **Preserve** — Approved knowledge, original voice recordings and transcripts are saved.
6. **Learn** — Learners explore preserved knowledge and ask questions through voice or text.

## Interactive Knowledge Hub

Anubhav goes beyond conventional knowledge archives.

Learners can interact with preserved expertise through AI-powered conversations. Instead of simply reading a document, they can ask questions, listen to responses, explore original recordings and understand the reasoning behind an expert's techniques.

Answers are grounded in the selected knowledge record and its original interview. When information has not been captured, Anubhav acknowledges the gap rather than inventing an answer.

The prototype includes 15 clearly labeled illustrative knowledge records demonstrating its versatility across personal, cultural and professional domains.

## Key Features

- Multilingual voice-first knowledge capture
- Intelligent and adaptive AI interviews
- Speech recognition and spoken AI responses
- Automatic structured knowledge generation
- Voice-based corrections and expert confirmation
- Original audio and transcript preservation
- Searchable Knowledge Hub
- Interactive voice and text Q&A
- Source-grounded answers
- Responsive and accessible user interface
- Demonstration mode without API credentials

## Supported Languages

- English
- Hindi
- Telugu
- Tamil

## Why Inclusive Education?

Education is not limited to classrooms, textbooks or formal institutions.

Anubhav enables experienced individuals to become knowledge contributors without requiring traditional documentation skills. It creates opportunities for younger generations, apprentices, vocational students and professionals to learn from real-world human expertise.

By combining regional-language voice technology with intelligent knowledge preservation, Anubhav aims to make practical education more accessible, inclusive and intergenerational.

## Our Mission

No lifetime of valuable human knowledge should disappear simply because it was never written down.

## Our Vision

To create a world where human expertise can be preserved, discovered and passed on across generations, languages, cultures and industries.

As AI continues to learn from humanity, Anubhav exists to ensure that humanity never loses what it already knows.

---

## Current Prototype

Anubhav is a working local hackathon prototype built with Google Gemini, Next.js, TypeScript and SQLite.

The application supports genuine multilingual AI interactions when configured with a Gemini API key, alongside a clearly labeled demonstration experience that runs without credentials.

It is packaged with Docker Compose for straightforward installation and independent evaluation.

The current version is intended for trusted local use. Production-grade user authentication, private account isolation and secure public sharing are planned for future development.

---

## Product Screenshots

> All screenshots below were captured from a clean local instance using built-in illustrative sample records (no API keys, credentials, or private recordings).

### Homepage & Synchronized Hero Showcase
![Homepage hero with rotating knowledge showcase and synchronized sample conversation card](docs/screenshots/homepage.png)

### Guided Voice Interview (`/capture?mode=sample`)
![Guided voice interview showing interviewer prompt, scripted sample response, and transcript panel](docs/screenshots/voice-interview.png)

### Structured Knowledge Review & Voice Corrections (`/review`)
![Structured knowledge review document with turn-level source citations](docs/screenshots/knowledge-review.png)

![Expert insights, missing information callout, original audio accordion, and Confirm and save actions](docs/screenshots/knowledge-review-actions.png)

### Knowledge Hub (`/library`)
![Knowledge Library with search, category filters, and sample knowledge cards](docs/screenshots/knowledge-hub.png)

### Interactive Q&A (`/library/traditional-handloom-weaving`)
![Ask about this knowledge section showing suggested questions, voice question toggle, and grounded demonstration answer](docs/screenshots/interactive-qa.png)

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
