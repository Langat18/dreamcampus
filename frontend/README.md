# KSG Integrated Management System — Frontend

React 19 + Vite frontend for the Kenya School of Government IMS.
**Plain JavaScript (JSX) — no TypeScript.**

## Tech stack

| Layer        | Technology                        |
|-------------|-----------------------------------|
| Framework   | React 19 + Vite 6                 |
| Routing     | React Router v7                   |
| API calls   | Axios + TanStack Query v5         |
| Global state| Zustand v5                        |
| Forms       | React Hook Form                   |
| Styling     | Tailwind CSS v3                   |
| Icons       | Lucide React                      |
| Real-time   | Laravel Echo + Pusher JS (Reverb) |
| Charts      | Recharts                          |

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment
cp .env.example .env
# Edit .env with your Laravel API URL

# 3. Start dev server
npm run dev
```

App runs at **http://localhost:3000**

The Vite dev server proxies `/api` requests to Laravel on port 8000 —
no CORS issues in development.

## Environment variables

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_APP_NAME="KSG Integrated Management System"
VITE_REVERB_APP_KEY=your-key
VITE_REVERB_HOST=localhost
VITE_REVERB_PORT=8080
VITE_REVERB_SCHEME=http
```

## Project structure

```
src/
├── api/
│   ├── axios.js          # Shared Axios instance — auto-attaches JWT token
│   ├── auth.api.js       # Login, register, logout, forgot-password
│   ├── tickets.api.js    # CRUD + status update + comments
│   └── reports.api.js    # Campus summaries, dept reports, export
│
├── store/
│   └── authStore.js      # Zustand — user, token, role, campus, dept
│
├── hooks/
│   └── index.js          # useAuth, useTickets, useTicket, useRealtimeTickets
│
├── router/
│   ├── index.jsx         # Full route tree with role guards
│   └── ProtectedRoute.jsx
│
├── components/
│   ├── shared/
│   │   ├── Layouts.jsx   # GuestLayout, StaffLayout, ManagementLayout
│   │   ├── Header.jsx    # Sticky header with user chip + sign out
│   │   ├── Sidebar.jsx   # Role-aware navigation sidebar
│   │   └── UI.jsx        # StatusBadge, MetricCard, FloatingInput, Spinner…
│   └── tickets/
│       └── NewTicketModal.jsx
│
├── pages/
│   ├── auth/             # LoginPage, ForgotPasswordPage
│   ├── guest/            # HomePage (full portal), TrackTicketPage
│   ├── staff/            # DashboardPage, TicketsPage, TicketDetailPage, ProfilePage
│   └── management/       # OverviewPage, ReportsPage, CampusDetailPage, UsersPage
│
└── utils/
    └── index.js          # cn, formatDate, timeAgo, CAMPUSES, DEPARTMENTS, SERVICES
```

## Role-based access

| Role       | Can access                                   |
|-----------|-----------------------------------------------|
| guest      | `/guest/*`                                   |
| staff      | `/staff/*` — dept + campus scoped            |
| management | `/staff/*` + `/management/*` — all campuses  |
| admin      | All routes                                   |

Access is enforced at two levels:
1. **Frontend** — `ProtectedRoute` checks role before rendering
2. **Backend** — Laravel API policies scope every query

## Scripts

```bash
npm run dev      # Dev server on :3000
npm run build    # Production build → dist/
npm run preview  # Preview production build
npm run lint     # ESLint
npm run format   # Prettier
```

## Brand colours

| Token         | Hex       | Usage                          |
|--------------|-----------|--------------------------------|
| ksg-brown     | #7F622C  | Primary — headers, buttons     |
| ksg-brown-dk  | #5a4520  | Hover state                    |
| ksg-brown-lt  | #f7f3ec  | Backgrounds, inputs            |
| ksg-lime      | #CBD300  | Accent — highlights, avatars   |
| ksg-lime-dk   | #8a8c00  | Lime text on light backgrounds |
