# Anubhav

**A lifetime of experience. Preserved.**

Anubhav is a local, voice-first knowledge preservation prototype for the Scaler × Wispr Flow India Runs on Voice Hackathon. It interviews an expert, preserves the original recordings and lets learners ask questions against that interview. English, Hindi, Telugu and Tamil use the same workflow.

## Start locally

Use Node.js 24 LTS and npm (the app uses built-in `node:sqlite`).

```sh
npm ci
npm run dev
```

Visit [the homepage](http://localhost:3000). If that port is occupied, use `npm run dev -- --hostname 127.0.0.1 --port 3001` and [open port 3001](http://127.0.0.1:3001).

## Start with Docker

Use Docker Compose 2.24 or newer for optional environment files.

```sh
docker compose up --build
```

Open [Anubhav](http://127.0.0.1:3000) (or [localhost:3000](http://localhost:3000) if port `3000` is unused on IPv6). On a fresh checkout, `docker compose up` also builds the image when needed. The standalone server listens on `0.0.0.0:3000` inside the container, and Compose publishes it on `127.0.0.1:3000`. The named volume `anubhav-data` holds the SQLite database and original audio files across container replacements. Stop it with `docker compose down`; keep the volume to retain your library.

Neither startup method requires credentials, an environment file or a database service. The sample interview, sample library and tab-only recorder work offline after the app loads. Previously confirmed records and original recordings remain readable without Gemini.

## Enable Gemini on the free tier

1. In [Google AI Studio Projects](https://aistudio.google.com/projects), check the **Billing Tier** for the exact project that owns your key. Use a free-tier project. A model being listed by the API does not establish the project’s billing tier.
2. Copy [.env.example](.env.example) to `.env.local` if that file does not already exist. Set `GEMINI_API_KEY` there and set `GEMINI_FREE_TIER_CONFIRMED=true` after verifying the project. Recheck the tier when replacing the key or changing billing.
3. Restart the dev server, or rerun `docker compose up -d` to reload the container configuration.

The server uses the official `@google/genai` SDK with the Gemini Developer API’s `v1beta` catalog. It intersects the current key’s models offering `generateContent` with a short allowlist of models documented for free-tier standard requests. Text/audio uses `gemini-3.5-flash-lite` when listed, with `gemini-3.1-flash-lite` as a catalog fallback. Speech prefers `gemini-3.8-flash-lite-tts`, then `gemini-2.5-flash-preview-tts`. Quota or access errors are surfaced to the user. The app does not upgrade projects, change billing, buy credits or switch to paid-only models. Google determines eligibility and provider quotas. [Pricing](https://ai.google.dev/gemini-api/docs/pricing) · [Billing tiers](https://ai.google.dev/gemini-api/docs/billing)

## Use the workflow

1. At **/capture**, choose a language and give consent. The browser records one response at a time. Pause, resume and listen back before keeping it.
2. Gemini transcribes the accepted audio and asks a follow-up informed by earlier answers. The follow-up is read aloud where supported. **Listen again** reuses prepared speech while it remains in the view. If network speech fails, a local browser voice is attempted. Readable text remains available.
3. Finish after one or more accepted answers. Gemini structures a draft using the transcript and flags missing details. The current interview and review URLs include the draft ID and reopen after refresh.
4. At **/review**, inspect the document, original audio and transcript. **Correct by voice** transcribes a correction and revises the draft. Review the updated text before selecting **Confirm and save**.
5. At **/library**, search and filter confirmed records. Open **/library/[id]** and ask a text or voice question in the record’s language. A grounded answer quotes an expert turn. The server verifies the quote against the selected transcript, including corrections. A missing answer is acknowledged in the record’s language. **Listen to answer** reads it aloud.

The homepage hero rotates across Personal, Cultural and Professional knowledge examples with a synchronized illustrative sample conversation card (using local browser speech synthesis without consuming Gemini API credits and respecting reduced-motion preferences). The homepage preview, the 15 illustrative library records and **/capture?mode=sample** retain labeled demonstrations. Sample saves and recordings made in the local-only fallback stay in the current tab until reload or close.

## Data and usage limits

- The SQLite database at `data/anubhav.sqlite` stores interview revisions, draft/confirmed state, transcripts, structured documents, audio references and generation timestamps. Original accepted interview and correction clips are saved under `data/audio/` with server-generated filenames. A voice question is transcribed for its answer and is not added to the original interview.
- Live requests send the necessary audio, text and interview context to Google after the user enters the live workflow. Google states that free-tier content may be used to improve its products. Use this unauthenticated app on a trusted local machine.
- Application-wide limits default to **10 generation attempts per rolling minute and 60 per rolling 24 hours**. Atomic SQLite reservations survive server restarts and count unsuccessful requests too. Speech, transcription, extraction, corrections and Q&A share the limits. The SDK makes one attempt per generation. Lower the limits with `ANUBHAV_MINUTE_LIMIT` and `ANUBHAV_DAILY_LIMIT`; zero pauses generation. These local allowances do not predict Google's remaining quota or enforce its billing tier.
- A clip is limited to 8 MiB; an interview accepts up to 12 interview responses. Network failures leave a pending clip available to retry while the view stays open. Revision checks prevent a stale tab from overwriting a newer draft. Only expert-confirmed live records appear in the library.
- Git and Docker builds exclude environment files, database files and private recordings. Compose passes the optional key only at runtime. Back up the full data directory or volume while the app is stopped to preserve both records and audio.

## Checks

```sh
npm run typecheck
npm run lint
npm run build
```

Microphone access requires localhost or HTTPS and browser permission. Spoken output can also depend on autoplay settings and device voices. The illustrations and font are bundled locally. [Image credits and prompts](public/images/CREDITS.md)
