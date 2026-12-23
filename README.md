# Sync Healthcare — Frontend Web App

Modern full-stack healthcare platform built with **Next.js 16 (App Router + Turbopack)**, **TanStack Query & Form**, **Tailwind CSS**, and **TypeScript**.

## Highlights

- **Video-Masked Hero Carousel:** 5-second auto-advancing clinical showcase with top progress bar.
- **JWT-Protected Clinical Directory:** Searchable doctors, specialties, slots, and photorealistic pharmaceutical product catalog with pagination.
- **Unified Deep Navy Portal:** Single role-based slide sidebar (`PortalSlideSidebar`) shared across the site, Doctor dashboard, and Admin/Super Admin dashboard.
- **Server-Side Google OAuth Redirect:** Full-page OAuth 2.0 login flow with first-party HttpOnly cookies via Next.js `/api/v1` proxy rewrites.
- **Healthcare Loading Experience:** Custom ECG heartbeat + medical cross spinners (`HealthcareLoader`, `MedicalStatSpinner`) across routes and dashboard tables/KPIs.
- **AI Care Assistant:** Persistent floating chatbot and dedicated triage view connected to the backend RAG API.
- **Responsive Design:** Built for mobile, tablet, and desktop viewports with touch swipe portal navigation.

## Getting Started

```bash
npm install
cp .env.example .env   # configure NEXT_PUBLIC_API_BASE_URL & OAuth client ID
npm run dev
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Next.js development server |
| `npm run build` | Create production build |
| `npm start` | Serve production build |
| `npm run lint` | Run Biome checks |
| `npm run format` | Format code with Biome |

## Documentation

- [Architecture & Auth Flow](docs/ARCHITECTURE.md)
