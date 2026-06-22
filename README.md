# Compass OS — Decision Operating System

A full-stack personal decision operating system built with Node.js, Express, Sequelize, Vite, React, TypeScript, and Tailwind CSS. Integrates the NVIDIA Build API for AI coaching.

---

## Architecture

```
Compass_Os/
├── backend/          # Node.js + Express + TypeScript + Sequelize
│   ├── src/
│   │   ├── controllers/    # Auth, Thoughts, Decisions, Experiments, Lessons, Reviews, AI Coach
│   │   ├── middleware/     # JWT auth middleware
│   │   ├── models/         # Sequelize models (User, Thought, Decision, Experiment, Lesson, Review, Tag)
│   │   ├── routes/         # Express routers
│   │   ├── services/       # NVIDIA AI Coach service
│   │   ├── config/         # Database configuration
│   │   └── index.ts        # Server entry point
│   └── tests/              # Jest + Supertest integration tests
└── frontend/         # Vite + React + TypeScript + Tailwind CSS
    └── src/
        ├── components/     # Sidebar, TopBar, QuickCapture
        ├── layouts/        # AppLayout (shell)
        ├── pages/          # Dashboard, Inbox, Decisions, Experiments, Lessons, Reviews, AI Coach
        ├── store/          # Zustand auth store
        ├── lib/            # Axios API client with token refresh
        └── types/          # TypeScript interfaces
```

---

## Quick Start (Development)

### Prerequisites
- Node.js 20+
- npm 9+

### 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env   # Edit .env and add your NVIDIA_API_KEY
npm run dev
```

The API will be available at `http://localhost:3000`.

### 2. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The UI will be available at `http://localhost:5173`.

---

## Environment Variables

Create `backend/.env`:

```env
NODE_ENV=development
PORT=3000

# JWT
JWT_SECRET=your-secret-key-here
JWT_REFRESH_SECRET=your-refresh-secret-here
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# NVIDIA Build API (get your key at build.nvidia.com)
NVIDIA_API_KEY=nvapi-your-key-here
NVIDIA_BASE_URL=https://integrate.api.nvidia.com/v1
NVIDIA_MODEL=meta/llama-3.1-70b-instruct

# MS SQL Server (leave blank to use SQLite locally)
# DB_HOST=
# DB_USER=
# DB_PASSWORD=
# DB_NAME=
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000
```

---

## Running with Docker Compose

```bash
# Build and start all services
docker-compose up --build

# Stop
docker-compose down
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3000`
- Health check: `http://localhost:3000/health`

---

## API Reference

All endpoints are prefixed with `/api` or `/api/v1`.

### Auth
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in, returns tokens |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/logout` | Log out |

### Resources (all require `Authorization: Bearer <token>`)
| Method | Path | Description |
|--------|------|-------------|
| GET/POST | `/api/thoughts` | List / create thoughts |
| GET/PUT/DELETE | `/api/thoughts/:id` | Get / update / delete thought |
| GET/POST | `/api/decisions` | List / create decisions |
| GET/PUT/DELETE | `/api/decisions/:id` | Get / update / delete decision |
| GET/POST | `/api/experiments` | List / create experiments |
| GET/PUT/DELETE | `/api/experiments/:id` | Get / update / delete experiment |
| GET/POST | `/api/lessons` | List / create lessons |
| GET/PUT/DELETE | `/api/lessons/:id` | Get / update / delete lesson |
| GET/POST | `/api/reviews` | List / create reviews |
| GET/PUT/DELETE | `/api/reviews/:id` | Get / update / delete review |

### AI Coach
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/ai/categorize` | Categorize a thought (`{thoughtId}`) |
| POST | `/api/ai/synthesize-review` | Synthesize a weekly review (`{reviewId}`) |
| POST | `/api/ai/analyze-decision` | Analyze a decision outcome (`{decisionId}`) |

---

## Running Tests

```bash
cd backend
npm test               # Run all tests (24 tests, 4 suites)
npm run test:coverage  # With coverage report
```

### Test results
```
Tests: 24 passed, 24 total
Suites: 4 passed (api, models, infra, constraints)
```

---

## Frontend Screens

| Screen | Route | Description |
|--------|-------|-------------|
| Dashboard | `/` | Focus score ring, stats, latest lesson, recent inbox |
| Inbox | `/inbox` | Capture and process thoughts, AI categorization |
| Decisions | `/decisions` | Create and track decisions |
| Experiments | `/experiments` | Run experiments against hypotheses |
| Lessons | `/lessons` | Capture learnings |
| Reviews | `/reviews` | Weekly review wizard with focus score |
| Graveyard | `/graveyard` | Archived thoughts and decisions |
| AI Coach | `/ai-coach` | NVIDIA-powered categorization and insights |

---

## Design System

- **Typography**: Inter (Google Fonts)
- **Colors**: Dark charcoal background, indigo accent, soft white text
- **Spacing**: 8px scale (xs→3xl)
- **Border radius**: 8–24px tokens
- **Motion**: 150–220ms transitions, no bouncy animations
- **Inspiration**: Linear, Stripe, Notion, Reflect

---

## Deployment

### Azure App Service (Backend)
```bash
cd backend
npm run build
# Deploy dist/ to Azure App Service
# Set environment variables in Azure portal
```

### Azure Static Web Apps (Frontend)
```bash
cd frontend
npm run build
# Deploy dist/ to Azure Static Web Apps
```

### GitHub Actions CI/CD
Add `.github/workflows/ci.yml` to run `npm test` on push and deploy on merge to main.

---

## Getting an NVIDIA API Key

1. Go to [build.nvidia.com](https://build.nvidia.com)
2. Sign up / log in
3. Navigate to **API Keys**
4. Create a new key and copy it
5. Add it to `backend/.env` as `NVIDIA_API_KEY`

The AI Coach uses `meta/llama-3.1-70b-instruct` by default. You can change this via the `NVIDIA_MODEL` environment variable.
