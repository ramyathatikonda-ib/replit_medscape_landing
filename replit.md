# ICD-Copy — Medscape Journal Club Landing Page

## Overview

Medscape Journal Club debate landing page about asymptomatic aortic stenosis. Built with React + Vite + Tailwind CSS with a lightweight Express API server. Containerized for local development and Kubernetes deployment.

## Stack

- **Frontend**: React 19, Vite, Tailwind CSS v4, shadcn/ui
- **Backend**: Express 5, TypeScript
- **Fonts**: EB Garamond (headings), Roboto (body)
- **Package manager**: pnpm
- **TypeScript version**: ~5.9
- **Container**: Node 18 Alpine, multi-stage Docker build
- **No database** — all API endpoints return mock data

## Project Structure

```text
/
├── index.html              # Template file (from GitHub template — DO NOT MODIFY)
├── kubeconfig.json         # Deployment config (from template — DO NOT MODIFY)
├── .gitlab-ci.yml          # CI pipeline config (from template — DO NOT MODIFY)
├── Dockerfile              # Multi-stage production build
├── docker-compose.yml      # Local containerized setup
├── .dockerignore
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
│       ├── app.ts          # Serves static client build in production
│       └── routes/
│           ├── index.ts
│           ├── health.ts       # GET /api/healthz
│           └── mockSave.ts     # Mock poll endpoints
└── pnpm-workspace.yaml    # Workspace config (includes client, server)
```

## Template Files (DO NOT MODIFY)

Three files from the GitHub template repo (ramyathatikonda/replit_medscape_template):
- `index.html` — SSO comment, Adobe launch tags, ad settings, medscapeads.js, ad containers
- `kubeconfig.json` — WebMD/Medscape deployment config (appid="icd-copy", containerport=5000)
- `.gitlab-ci.yml` — GitLab CI pipeline include

## Containerization

### Docker Build (multi-stage)

1. **client-deps** — Installs client npm dependencies
2. **server-deps** — Installs server npm dependencies
3. **client-build** — Builds Vite static assets into `client/dist/`
4. **server-build** — Compiles TypeScript server into `server/dist/`
5. **production** — Node 18 Alpine with only production server deps + compiled assets

### Local Setup

```bash
docker-compose up --build
```
App available at `http://localhost:5000`

### Kubernetes

The container aligns with `kubeconfig.json`:
- Listens on port **5000** (matches `containerport`)
- Health endpoint at **GET /health** (matches `liveprobe`)
- Single container serves both static frontend and API
- Built on Node 18 Alpine (matches `dockerbuild: ikenv-node18-dev`)

### Endpoints

- `GET /health` — Kubernetes liveness probe (returns `{"status":"ok"}`)
- `GET /api/healthz` — API health check
- `POST /api/mock-save` — Mock QNA save
- `POST /api/poll/:debateId/vote` — Mock poll vote
- `GET /api/poll/:debateId/stats` — Mock poll statistics
- `GET /*` — Serves client SPA (production only)

## Running (Development)

- Client dev server: `cd client && PORT=5000 npx vite --host 0.0.0.0` (port 5000)
- API server: `cd server && PORT=5001 npx tsx ./src/index.ts` (port 5001)
- Vite proxies `/api` requests to the API server on port 5001

## QNA Integration

- **Local dev**: POST to `/api/mock-save`, GET `/api/poll/:debateId/stats`
- **Production**: Client-side POST to Medscape API (`api.medscape.com`)
- **Env vars**: `VITE_QNA_API_BASE_URL`, `VITE_SITE_ID`, `VITE_FORM_ID`, `VITE_QUESTIONNAIRE_ID`

## Key Rules

- No database dependencies
- No discussion/comments widget
- No explicit replit references in client or server code
- Template files at root must remain unchanged (including all commented lines)
- kubeconfig.json must not be overridden
