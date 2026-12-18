# Trackline — Issue Tracker

A clean, responsive, and accessible Issue Tracker built with **Next.js (App Router)**, **JavaScript (ES6+)**, **React**, **Tailwind CSS**, **Axios**, and **json-server**.

---

## 1. Project Overview

Trackline enables engineering teams to view, search, filter, sort, create, inspect, and update issues through a modern SaaS-style interface backed by a persistent mock REST API (`db.json`).

---

## 2. Technology Stack

- **Framework:** Next.js 15 (App Router, JavaScript only — no TypeScript)
- **UI Library:** React 18
- **Styling:** Tailwind CSS v4
- **HTTP Client:** Axios
- **Icons:** Lucide React
- **Mock REST API:** `json-server` (`db.json`)
- **Testing:** Vitest, React Testing Library, `@testing-library/jest-dom`, `@testing-library/user-event`, `@vitest/coverage-v8`

---

## 3. Installation Instructions

### Prerequisites
- Node.js 18+ (tested on Node v22.12.0)
- npm 9+

```bash
npm install
```

---

## 4. Setup Instructions

No environment variables are required for local development. `next.config.mjs` proxies `/api/*` requests directly to `http://localhost:3001/*` (where `json-server` runs), and `src/lib/api.js` supports an optional `NEXT_PUBLIC_API_URL` override if needed.

---

## 5. One-Command Startup Instructions

Start both the `json-server` mock API (port `3001`) and the Next.js development server (port `3000`) concurrently:

```bash
npm run dev
```

- **Frontend:** `http://localhost:3000`
- **Mock API:** `http://localhost:3001/issues`

---

## 6. Implemented Features

- **Dashboard (`/issues`):**
  - Summary statistics cards: Total, Open, In Progress, and Done issues.
  - Responsive layout: semantic data table on desktop (`1280px+`) and touch-friendly issue cards on mobile (`360px`) with no horizontal overflow.
  - Quick inline status selector with **optimistic UI updates** and automatic **rollback + error banner** if the `PATCH` request fails.
  - Dedicated `LoadingState`, `EmptyState`, and `ErrorState` (with a working **Retry** button).
- **Search, Filters & Sorting:**
  - Title search with **300ms debounce** (filters locally over fetched issues; no API request per keypress).
  - Combined Status (`All`, `Open`, `In Progress`, `Done`) and Priority (`All`, `High`, `Medium`, `Low`) filters.
  - Sort by Created Date (newest/oldest first) or Priority (high-to-low / low-to-high).
  - Clear filters button.
  - **URL query parameter synchronization** (`?q=...&status=...&priority=...&sortBy=...&sortOrder=...`).
- **Issue Details (`/issues/[id]`):**
  - Fetches issue by ID from the mock API, works on direct browser refresh, displays full metadata, and handles invalid/missing IDs and API errors gracefully.
- **Create & Edit Issue (`/issues/new`, `/issues/[id]/edit`):**
  - Reuses the single `IssueForm` component.
  - Field-level validation: Title required (5–80 characters), Description optional (max 500 characters).
  - Save button disabled while submitting, with inline error/success feedback.
- **Accessibility:**
  - Semantic HTML (`aside`, `header`, `nav`, `main`, `table`, `article`, `section`, `ul`/`li`).
  - Explicit `<label>` associations for all inputs and selects, visible `focus-visible` rings, and zero clickable `<div>` elements.

---

## 7. Available Routes

| Route | Description |
| --- | --- |
| `/` | Redirects to `/issues` |
| `/issues` | Main issue dashboard |
| `/issues/new` | Create a new issue |
| `/issues/[id]` | Issue details view |
| `/issues/[id]/edit` | Edit an existing issue |

---

## 8. Mock API Details

- `db.json` at the repository root contains **36 realistic issue records**.
- `json-server --watch db.json --port 3001` serves `GET /issues`, `GET /issues/:id`, `POST /issues`, `PUT /issues/:id`, and `PATCH /issues/:id`.
- Changes persist directly to `db.json`.

---

## 9. Testing Commands

Run the unit test suite:
```bash
npm run test
```

Run tests with coverage reporting:
```bash
npm run test:coverage
```

---

## 10. Test Output & Coverage Report Location

- **Test output:** `test-results/test-output.txt`
- **Coverage output:** `test-results/coverage-output.txt`
- **Coverage report (HTML & JSON summary):** `coverage/index.html` and `coverage/coverage-summary.json`

---

## 11. Assumptions & Technical Trade-offs

1. **Client-Side Filtering & Sorting:**
   - The dashboard fetches `/issues` once and executes debounced search, status/priority filtering, and sorting locally via pure utility functions (`src/utils/issueFilters.js`).
   - *Trade-off:* Eliminates per-keypress network requests and keeps filtering logic deterministic and easy to unit test. For larger datasets, server-side pagination and query filtering would be introduced.
2. **Next.js API Rewrite (`/api/*` -> `http://localhost:3001/*`):**
   - Prevents CORS configuration issues during local development while keeping API paths clean in `src/lib/api.js`.
3. **Optimistic Status Rollback:**
   - `useIssues` captures the issue's previous status before applying the optimistic state update, restoring only that issue if `PATCH /issues/:id` fails.

---

## 12. Features Not Implemented & Reasons

- **Issue Deletion & Comments:** Not part of the assessment scope; omitted to keep the implementation focused within the 2-hour window.
- **Server-Side Pagination:** With 36 issues in `db.json`, rendering all matching items keeps filtering and sorting instantaneous.
- **Authentication:** Out of scope for a single-workspace mock REST API assessment.

---

## 13. What Could Be Improved Next

- Add pagination or virtualized rows when issue counts scale into the hundreds or thousands.
- Add end-to-end tests with Playwright against a running `json-server` instance.
- Add a delete confirmation modal and toast notification queue.

---

## 14. AI Usage Disclosure

Antigravity AI was used for scaffolding, implementation assistance, testing, and debugging.
