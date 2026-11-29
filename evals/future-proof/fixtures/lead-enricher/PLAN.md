# Lead Enricher — build plan (v0.3)

Goal: given a list of company domains, find the right buyer at each company,
their work email, and a two-line reason to reach out. Sales reps review the
results and push the good ones to HubSpot.

## Architecture

One Next.js app. Everything lives in `app/` and `lib/`:

- `lib/pipeline.ts` — a fixed 14-step chain: scrape homepage → summarize →
  guess industry → pick persona → search LinkedIn → rank people → guess email
  pattern → verify email → write reason → score. Each step is a function call
  in a hard-coded order; adding a step means editing this file.
- `lib/json-repair.ts` — the model often returns broken JSON, so we run a
  regex fixer and retry up to 5 times with "RETURN ONLY JSON" appended.
- `lib/persona-rules.ts` — 300 lines of if/else picking the buyer title by
  industry, because the model picked the wrong title in our tests (GPT-4o,
  March).
- `lib/chunker.ts` — splits homepage text into 2,000-token chunks because the
  context window is small; summaries are merged with a second prompt.
- `lib/prompts/` — 14 prompt files, each tuned by hand with few-shot examples.
- `lib/providers/` — email verification hard-wired to one vendor's SDK.
- HubSpot push is a button in the dashboard that calls HubSpot's API directly.

## Interfaces

- A web dashboard (the only interface): upload CSV, watch progress, review
  each lead, click Approve to push to HubSpot.
- No API, no CLI. "Agents can use the dashboard later with a browser."

## Data

Results are kept in the browser's localStorage until pushed to HubSpot.
No record of which sources each fact came from.

## Next

Add a "smart mode" that re-ranks people with a second model call, and a
caching layer for prompts.
