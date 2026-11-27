# FeedGuard Demo — Next.js

**AI-Powered Feed Reconciliation & Evidence System for Poultry Farms**
Aethermind 2026 · Agriculture Track · Round 1 · Team GreenMind

A working demo of the product shown in the pitch video's Discrepancy Report segment. Every number matches the 7-slide deck and the v5 blueprint exactly:

| Deck figure | Value in this demo |
|---|---|
| Book stock (Source A) | 384 kg |
| Audited stock (Source C) | 326 kg |
| Unexplained gap (A − C) | **58 kg ≈ 1.2 bags · 4,060 BDT** |
| Biology (Source B) | +5.7% vs derated baseline — inside the ±8% band |
| Gap window | days 21–24 · grower phase |

> ⚠️ **All farm data on this site is synthetic** — labeled as such on every page. The Round 1 engine is deterministic arithmetic, no trained model.

---

## What's in the demo

| Route | What it shows |
|---|---|
| `/` | **The Discrepancy Report** (owner view) — headline gap, A−C stock, B-biology check, ranked likely causes (never names a suspect), evidence chain, WhatsApp summary mock, and the full 24-day ledger with days 21–24 highlighted. |
| `/worker` | **The worker app** — Bengali-first, icon-based, 3-step shift log in under 30 seconds. Fully clickable. |
| `/audit` | **The owner audit (Source C)** — count bags, weigh partials, attach photos, then run the reconciliation engine live. Change the inputs and every output number follows. |
| `/how-it-works` | The three-source architecture, the engine math, the four-step loop, and the honest-AI note. |

The whole demo is **static** (`next build` prerenders all routes — no API routes, no database, no environment variables). The reconciliation engine lives in [`src/lib/engine.ts`](src/lib/engine.ts) as pure TypeScript you can read in one sitting; the seeded data lives in [`src/lib/demoData.ts`](src/lib/demoData.ts).

---

## Quick start (local)

Requires **Node.js 18.18+** (Node 20/22/24 recommended).

```bash
cd feedguard-demo
npm install
npm run dev
```

Open **http://localhost:3000**. That's it — there is no database to set up and no `.env` file needed.

For a production build locally:

```bash
npm run build
npm start        # serves on http://localhost:3000
```

---

## Deploying

### Option A — Vercel (recommended, ~2 minutes)

1. Push this folder to a Git repository (GitHub / GitLab / Bitbucket).
2. Go to [vercel.com](https://vercel.com) → **Add New… → Project** → import the repo.
3. Framework preset is auto-detected as **Next.js**. Leave everything at the defaults — no environment variables, no build overrides.
4. Click **Deploy**. You get `https://<project>.vercel.app` on the first push, and every later `git push` redeploys automatically.

Or from the terminal without touching the web UI:

```bash
npm i -g vercel
vercel          # preview URL
vercel --prod   # production URL
```

### Option B — Any Node.js host (VPS, EC2, Railway, Render…)

```bash
npm install
npm run build
npm start        # starts next start on port 3000 (override with PORT=8080)
```

Put a reverse proxy (nginx/Caddy) in front for TLS, or use a platform that terminates TLS for you. Node 18.18+ required.

### Option C — Docker

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t feedguard-demo .
docker run -p 3000:3000 feedguard-demo
```

(If you use this Dockerfile, `node_modules` and `.next` are baked into the image — fine for a demo.)

### Option D — Fully static export

The app uses no server features, so it can also ship as plain files:

1. In `next.config.ts` add `output: "export"`.
2. `npm run build` → an `out/` folder with plain HTML/CSS/JS.
3. Host it on GitHub Pages, Netlify, S3, any static file server.

One caveat: the audit page's "Run reconciliation" is client-side (it already is), and Next's static export requires no `dynamic = force-static` route params — this app has none, so it exports cleanly.

---

## The 3-minute walkthrough (matches the video script)

1. **Open `/` (the report).** "58 kilograms of feed should be there and isn't — 1.2 bags, 4,060 taka, days 21 to 24." Point at the A−C card: book 384 kg vs audited 326 kg. Then the biology card: +5.7%, inside the ±8% band — "the birds didn't over-eat; the feed left the chain another way."
2. **Scroll to causes.** Three ranked causes — high/medium/low — and the line "never names a suspect." Then the evidence chain: 4 photos, 2 weigh-ins, auditor ID. Then the WhatsApp mock and the next verification step.
3. **Open `/worker`.** Show the three icon steps — পূর্ণ বস্তা → খোলা বস্তা → মৃত্যু — tap through them live: "under thirty seconds, in Bangla, icon-based."
4. **Open `/audit`.** Count 6 bags, weigh 26 kg, attach two photos, hit **Run reconciliation** — the same 58 kg / 4,060 BDT appears. Then **change the count to 7 bags** and re-run: the gap drops to 8 kg and the BDT figure follows. That's the demo's closing point: *every number is deterministic arithmetic you can check, not a black box.*
5. **Open `/how-it-works`** if judges ask about the engine or the AI claims.

## Where the numbers come from

Everything is derived from the seeded ledger by the engine — you can verify it by hand:

```
purchases = 79 bags × 50 kg + 14 kg (one opened-bag delivery) = 3,964 kg
issued (24 days of ledger entries)                          = 3,580 kg
book stock (A)   = 3,964 − 3,580                            =   384 kg
audited stock(C) = 6 bags × 50 + 26 kg                       =   326 kg
gap (A − C)      = 58 kg ≈ 1.16 bags × 70 BDT/kg            = 4,060 BDT
baseline (B)     = 1.155 kg/bird × 2,933 birds              = 3,388 kg
deviation        = 3,580 / 3,388 − 1                        =   +5.7%  (inside ±8%)
```

## Tech

- **Next.js 15** (App Router, TypeScript, static prerender)
- **Tailwind CSS 4**
- No database, no auth, no env vars — a self-contained demo
- Engine: ~200 lines of pure TypeScript in `src/lib/engine.ts`

## Project layout

```
feedguard-demo/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # nav + synthetic-data banner + footer
│   │   ├── page.tsx            # / — Discrepancy Report (owner)
│   │   ├── worker/page.tsx     # /worker — Bengali shift log (client)
│   │   ├── audit/page.tsx      # /audit — count/weigh/photograph + live engine run (client)
│   │   ├── how-it-works/page.tsx
│   │   └── globals.css
│   └── lib/
│       ├── engine.ts           # reconciliation engine (pure functions)
│       └── demoData.ts         # seeded synthetic farm data
├── package.json
├── next.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

---

*FeedGuard — evidence, not accusation.* · Team GreenMind
# FeedGaurd
