# NoFiltr OS

> Competitor Intelligence Dashboard — v6
> Built for: Lennert | The Identity Architect | nofiltr.io

---

## 🚀 Deploy in 5 minutes (free, permanent URL)

### Step 1 — Push to GitHub
1. Go to [github.com](https://github.com) → **New repository**
2. Name it `nofiltr-os` → **Create repository**
3. On your machine (or use GitHub web upload):
   - Upload all files from this folder keeping the folder structure intact
   - OR use GitHub Desktop: drag this folder in, commit, push

### Step 2 — Deploy to Vercel
1. Go to [vercel.com](https://vercel.com) → **Sign up with GitHub** (free)
2. Click **"Add New Project"**
3. Import your `nofiltr-os` repo
4. Vercel auto-detects Vite — click **Deploy**
5. In ~60 seconds you get: `nofiltr-os.vercel.app` (or custom name)

### Step 3 — Update anytime
- Edit `src/App.jsx` on GitHub directly (web editor)
- Commit → Vercel auto-redeploys in 30 seconds
- Your URL stays the same forever

---

## 🧠 NoFiltr OS — Agent Roadmap

This repo is the foundation. Here's the full build-out:

```
nofiltr-os/
├── src/
│   ├── App.jsx                    ← Current: static dashboard (v6)
│   ├── agents/
│   │   ├── competitorAgent.js     ← Phase 2: Claude API scraper agent
│   │   ├── adsAgent.js            ← Phase 3: FB Ads Library monitor
│   │   └── contentAgent.js        ← Phase 4: Content gap analyzer
│   ├── data/
│   │   └── competitors.js         ← Extract data here for agent writes
│   └── components/
│       ├── Dashboard.jsx
│       ├── DetailPanel.jsx
│       └── AgentStatus.jsx        ← Shows last-updated timestamps
├── api/
│   └── refresh.js                 ← Vercel serverless function (Claude API)
└── README.md
```

### Phase 1 — NOW ✅
Static dashboard deployed at permanent URL. All 30 competitors, all links, bios verified.

### Phase 2 — Post-Medellín (May/June)
**Live refresh agent** — "Refresh Intel" button per competitor:
- Calls `/api/refresh.js` (Vercel serverless)
- That calls Claude API with web_search tool
- Returns updated bio, follower count, new offers
- Updates card live without full page reload
- Cost: ~$2–5/month

### Phase 3 — June/July
**n8n automation on Railway:**
- Weekly cron → Apify IG scraper → Claude analysis
- Pushes diffs to Airtable → dashboard reads live
- Slack/WhatsApp digest of changes
- Cost: ~$20–30/month

### Phase 4 — Q3 2026
**Full NoFiltr OS:**
- Client tracker (Faisal, Stefan, new clients)
- Content calendar agent (gap analysis vs competitors)
- Lead scoring agent (DM → qualify → book call)
- Revenue dashboard
- All agents talking to each other via n8n

---

## 🔑 Environment variables (Phase 2+)

Create `.env.local` (never commit this):
```
ANTHROPIC_API_KEY=sk-ant-...
AIRTABLE_API_KEY=...
AIRTABLE_BASE_ID=...
```

Add these in Vercel dashboard → Settings → Environment Variables.

---

## Stack
- **Frontend:** React + Vite
- **Hosting:** Vercel (free tier)
- **Agent runtime (Phase 2):** Vercel Serverless Functions
- **Automation (Phase 3):** n8n on Railway
- **Scraping (Phase 3):** Apify
- **Database (Phase 3):** Airtable
- **AI:** Anthropic Claude API (claude-sonnet-4-20250514)

---

*Last updated: March 2026*
