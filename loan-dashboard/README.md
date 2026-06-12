# Loan Creation Dashboard

A React + Vite dashboard showing daily loan creation stats from the MOSO borrower portal.

## Features

- Daily loan counts visualized as a bar chart
- Filter by month (All / April / May / June)
- Click any bar to inspect that day's detail
- Top & bottom days ranked table
- Fully responsive, dark mode supported

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to Vercel

### Option 1 — Vercel CLI (fastest)

```bash
npm install -g vercel
vercel
```

Follow the prompts. Done — Vercel auto-detects Vite.

### Option 2 — GitHub + Vercel dashboard

1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new
3. Import the repo → Vercel detects Vite automatically
4. Click **Deploy**

No environment variables needed.

## Tech stack

- React 18
- Vite 5
- Chart.js 4 + react-chartjs-2
- CSS Modules (zero extra dependencies)
- Tabler Icons (webfont, loaded via CDN in index.html)
