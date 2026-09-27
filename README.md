# Stratyon v2 · Web App

AI-assisted strategy reports for companies. A firm answers a short onboarding survey (industry, size, goals), then requests reports. The backend pulls marketing and analytics data, scores performance, and has Claude write the findings and recommendations. This repo is the Next.js front end: dashboard, report library, analytics, and a chat advisor grounded in the firm's own reports.

![Stratyon dashboard with report list and AI advisor](docs/screenshots/dashboard.jpg)

![Stratyon analytics page with KPIs and status breakdown](docs/screenshots/analytics.jpg)

<sub>Screenshots taken in mock mode (`NEXT_PUBLIC_USE_MOCK=true`), so the data is sample data.</sub>

## Features

- **Onboarding survey:** multi-step wizard (industry → size → goals → review) that sets up the firm profile.
- **Dashboard:** score, trend and report counts at a glance, with the report list and the AI advisor side by side.
- **Reports:** create a report, follow its status (`pending → in_progress → completed`), read the executive summary, findings and recommendations, export the PDF.
- **Analytics:** KPI bars, status breakdown, score trend over time.
- **AI Advisor:** chat scoped to the signed-in firm's report history, with optimistic message rendering.
- **Quality-of-life:** ⌘K command palette, light/dark theme, notifications, collapsible sidebar.
- **Mock mode:** every service has a mock implementation, so the whole UI runs without a backend.

## Stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Data fetching | TanStack Query, Axios with an auth interceptor |
| State | Zustand |
| Forms & validation | React Hook Form + Zod |
| UI | Tailwind CSS 4, daisyUI, Radix primitives, lucide icons |

## Run it

```bash
npm install

# Option A: no backend needed
NEXT_PUBLIC_USE_MOCK=true npm run dev

# Option B: against the Spring Boot API
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1 npm run dev
```

Open http://localhost:3000. In mock mode any login works.

## Project layout

```
src/
├── app/
│   ├── (auth)/        login, register, survey
│   └── (dashboard)/   dashboard, reports, reports/[id], analytics, settings
├── components/        layout, auth, survey wizard, ui
├── services/          api-client + one service per domain (auth, firms, reports, chatbot…)
└── lib/               mock flag, utils
```

## Related

- API: [stratyonv2-backend](https://github.com/omeraydmr/stratyonv2-backend) (Java 21, Spring Boot 3). The full API contract lives in its [`BACKEND_API.md`](https://github.com/omeraydmr/stratyonv2-backend/blob/main/BACKEND_API.md).
- Stratyon v1 (geo-intelligence, Python): [geoint-backend](https://github.com/omeraydmr/geoint-backend) · [geoint-frontend](https://github.com/omeraydmr/geoint-frontend)
