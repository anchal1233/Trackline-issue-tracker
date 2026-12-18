# Trackline

Trackline is a lightweight issue tracker for engineering teams, built with Next.js (App Router), JavaScript, Tailwind CSS, and `json-server`.

## What's Inside

- **Framework:** Next.js 15 (App Router, ES6+ JavaScript)
- **UI & Styling:** React 18, Tailwind CSS v4, Lucide icons
- **Data & Mock Backend:** Axios + `json-server` backed by `db.json`
- **Testing:** Vitest, React Testing Library, `@testing-library/user-event`, `@vitest/coverage-v8`

## Getting Started

Make sure you have Node.js 18+ and npm installed, then install dependencies:

```bash
npm install
```

No `.env` setup is needed for local development. `next.config.mjs` rewrites `/api/*` requests to `http://localhost:3001/*` where `json-server` runs (you can still override the base URL via `NEXT_PUBLIC_API_URL` if needed).

### Running the App

Start both the Next.js frontend and the `json-server` mock API with a single command:

```bash
npm run dev
```

Once both processes are up:
- App: `http://localhost:3000`
- Mock API: `http://localhost:3001/issues`

## Features

- **Dashboard (`/issues`):** Shows Total, Open, In Progress, and Done counts, plus loading, empty, and error states (with a Retry button if the API is unreachable).
- **Search, Filters & Sorting:** Live title search debounced by 300ms (filtered locally so typing doesn't spam the API), combined status and priority filters, sorting by created date or priority, and URL query param sync (`?q=...&status=...&priority=...&sortBy=...&sortOrder=...`).
- **Quick Status Updates:** Inline status dropdowns update the UI optimistically and roll back to the previous status with an error banner if the `PATCH` request fails.
- **Issue Details (`/issues/[id]`):** Loads a single issue by ID, works on direct page refresh, and handles missing IDs or failed requests cleanly.
- **Create & Edit (`/issues/new`, `/issues/[id]/edit`):** Both pages share a single `IssueForm` component with inline validation (title required, 5–80 characters; description optional, up to 500 characters) and disabled submit state while saving.
- **Responsive & Accessible:** Uses a sidebar + table layout on desktop (`1280px+`) and switches to touch-friendly cards on mobile (`360px`) without horizontal scrolling. All inputs have explicit labels, interactive elements use native `<button>`/`<a>` tags with visible focus rings, and no clickable `<div>`s are used.

## Routes

- `/` — redirects to `/issues`
- `/issues` — main dashboard
- `/issues/new` — create a new issue
- `/issues/[id]` — issue details
- `/issues/[id]/edit` — edit an existing issue

## Mock API

`db.json` holds 36 sample issues. `json-server --watch db.json --port 3001` exposes `GET /issues`, `GET /issues/:id`, `POST /issues`, `PUT /issues/:id`, and `PATCH /issues/:id`, persisting any changes directly back to `db.json`.

## Testing & Coverage

Run the unit tests:

```bash
npm run test
```

Run tests with coverage:

```bash
npm run test:coverage
```

Saved reports in the repository:
- Test output: `test-results/test-output.txt`
- Coverage summary output: `test-results/coverage-output.txt`
- HTML & JSON coverage report: `coverage/index.html` and `coverage/coverage-summary.json`

## Assumptions & Trade-offs

- **Local filtering and sorting:** Fetching `/issues` once and filtering in `src/utils/issueFilters.js` keeps search snappy and avoids extra API requests per keystroke. For a much larger dataset, I'd move filtering and pagination to the server.
- **API proxy in `next.config.mjs`:** Routing `/api/*` through Next.js avoids CORS headaches in local dev and keeps `src/lib/api.js` clean.
- **Scoped optimistic rollback:** `useIssues` stores only the changed issue's previous status before sending `PATCH`, so a failed update reverts just that item without clobbering other UI state.

## Intentionally Left Out

- **Issue deletion & comments:** Kept out of scope to stay focused on the core CRUD, filtering, and optimistic update flows within the 2-hour window.
- **Server-side pagination:** With 36 records in `db.json`, rendering the filtered list directly is fast enough.
- **Authentication:** Not needed for a single-workspace mock API.

## Next Steps

- Add pagination or row virtualization for larger issue counts.
- Add Playwright end-to-end tests against a running `json-server` instance.
- Add a delete confirmation modal and toast notifications.

## AI Usage Disclosure

Antigravity AI was used for scaffolding, implementation assistance, testing, and debugging.
