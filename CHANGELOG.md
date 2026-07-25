# Deploy Log

Production: <https://sharing.sarbeh.com> (Cloudflare Worker `ai-builder-web`).
Deploy command: `bun run deploy` — see [README](./README.md#-deploy).

---

## 2026-04-27

**Version:** `06ab2b1d-c759-48ce-aa47-6c633aefbe16`

New routes live:
- `/agent` — Agent flow (auth-gated)
- `/journey` — Journey hero/stages (public)
- `/aku` — aku.md flow (auth-gated, persists drafts to `AKU_KV`)

Touched: agent + journey + aku pages, components, and `/api/agent/*` endpoints.

## 2026-04-26

**Version:** `7fdbaff9-5e5e-4ade-94f4-a0202ef0b40d`

- Per-sesi card thumbnails on `/sesi` (21 isometric illustrations under `public/sesi/sesi-XX.jpeg`).
- Hero illustration on each `/sesi/<slug>` detail page (max-height 280px banner).
- KV namespace `AKU_KV` created (id `6bb825120f77446db70bd42a03e0ea60`) and bound — replaced `REPLACE_WITH_KV_NAMESPACE_ID` placeholder that was blocking `wrangler deploy`.
- Fixed `package.json` deploy script: was wired for Pages (wrong target), now runs `astro build && wrangler deploy` against the Worker.
