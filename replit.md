# ICD-Copy — Medscape Journal Club Landing Page

## Overview

Medscape Journal Club debate landing page about asymptomatic aortic stenosis. Built with React + Vite + Tailwind CSS with a lightweight Express API server.

## Stack

- **Frontend**: React 19, Vite, Tailwind CSS v4, shadcn/ui
- **Backend**: Express 5, TypeScript
- **Fonts**: EB Garamond (headings), Roboto (body)
- **Package manager**: pnpm
- **TypeScript version**: ~5.9
- **No database** — all API endpoints return mock data

## Project Structure

```text
/
├── index.html              # Template file (from GitHub template — DO NOT MODIFY)
├── kubeconfig.json         # Deployment config (from template, appid="icd-copy")
├── .gitlab-ci.yml          # CI pipeline config (from template — DO NOT MODIFY)
├── client/                 # React frontend
│   ├── index.html          # Vite entry (template base + React mount)
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── components.json     # shadcn/ui config
│   ├── public/             # Static assets (favicon, opengraph image)
│   └── src/
│       ├── main.tsx
│       ├── App.tsx
│       ├── index.css
│       ├── lib/
│       │   ├── qnaConfig.ts    # Debate content, QNA config, Medscape API settings
│       │   └── utils.ts
│       ├── hooks/
│       ├── pages/
│       │   ├── LandingPage.tsx
│       │   └── not-found.tsx
│       └── components/
│           ├── Header.tsx
│           ├── HeroSection.tsx
│           ├── DebateSection.tsx
│           ├── QNASection.tsx
│           ├── ReferencesSection.tsx
│           ├── Footer.tsx
│           ├── AdPlaceholder.tsx
│           └── ui/            # shadcn/ui components
├── server/                 # Express API server
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts
│       ├── app.ts
│       └── routes/
│           ├── index.ts
│           ├── health.ts       # GET /api/healthz
│           └── mockSave.ts     # Mock poll endpoints
└── pnpm-workspace.yaml    # Workspace config (includes client, server)
```

## Template Files (DO NOT MODIFY)

Three files from the GitHub template repo (ramyathatikonda/replit_medscape_template):
- `index.html` — SSO comment, Adobe launch tags, ad settings, medscapeads.js, ad containers
- `kubeconfig.json` — WebMD/Medscape deployment config (only `appid` changed to `"icd-copy"`)
- `.gitlab-ci.yml` — GitLab CI pipeline include

## Key Features

- YES/NO debate sections with color-coded cards (green #0A7B5A / red #C20A20)
- QNA voting poll with 3 choices, results bar chart after voting
- References and Related Articles sections
- Responsive design with mobile hamburger menu
- Ad placeholder slots between debate arguments

## QNA Integration

- **Local dev**: POST to `/api/mock-save`, GET `/api/poll/:debateId/stats`
- **Production**: Client-side POST to Medscape API (`api.medscape.com`)
- **Env vars**: `VITE_QNA_API_BASE_URL`, `VITE_SITE_ID`, `VITE_FORM_ID`, `VITE_QUESTIONNAIRE_ID`

## Running

- Client dev server: `cd client && PORT=5000 npx vite --host 0.0.0.0` (port 5000)
- API server: `cd server && PORT=5001 npx tsx ./src/index.ts` (port 5001)
- Vite proxies `/api` requests to the API server on port 5001

## Key Rules

- No database dependencies
- No discussion/comments widget
- No explicit replit references in client or server code
- Template files at root must remain unchanged (including all commented lines)
