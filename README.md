# Donuts Dashboard

A responsive single-page React dashboard for a donut shop owner. Includes mock authentication, bilingual UI (EN/AR with RTL), order management with React Query over an in-memory data layer, and sales insights with charts.

## Tech Stack
- React + TypeScript (Vite)
- Tailwind CSS
- React Query for mock data fetching/mutations
- Recharts for charts
- Lucide for icons

## Features
- **Authentication**: Simple email/password gate (accepts any non-empty input) with localStorage persistence.
- **Bilingual UI**: English/Arabic toggle, RTL layout when Arabic is active.
- **Orders Management**: Filter by status, search by customer/ID, click rows for a side drawer with details and step-by-step status updates.
- **Dashboard Insights**: Sales totals (today/week/month), status counts, and top donut flavors chart.
- **Responsive Layout**: Sidebar navigation, top navbar, and mobile-friendly drawer behavior.

## Getting Started
1. Install dependencies
   ```bash
   npm install
   ```
2. Run the dev server
   ```bash
   npm run dev
   ```
   The console will show the local URL (usually http://localhost:5173).
3. Build for production
   ```bash
   npm run build
   ```
4. Tests
   ```bash
   npm test
   ```

## Project Structure
```
src/
  features/
    auth/          # auth context + login screen
    dashboard/     # metrics, charts, summary cards
    i18n/          # language context + translations
    orders/        # orders hooks, constants, table & drawer
    settings/      # basic settings page
  shared/
    components/    # reusable UI pieces
    hooks/         # shared hooks (localStorage)
    lib/           # types, mock data, utilities
  __tests__/       # vitest unit tests
```

## Notes
- Data is in-memory and resets on reload (no backend required).
- All text is wired to the translation layer so EN/AR stay in sync.
