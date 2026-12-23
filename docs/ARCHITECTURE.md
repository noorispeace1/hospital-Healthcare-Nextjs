# Sync Healthcare Frontend Architecture

## Design System

Unified **Deep Hospital Navy** palette applied across marketing pages, authentication cards, product catalog, AI Care Assistant, and the unified portal:

| Role | Color |
|---|---|
| Global Background | `#071a2b` |
| Sidebar / Header / Inputs | `#091d31` |
| Cards & Panels | `#0d263e` |
| Primary Action (Medical Blue) | `#0284c7` |
| Accent (Clinical Teal) | `#14b8a6` |

## Same-Origin API Proxy & Auth Cookies

- `next.config.ts` rewrites `/api/v1/:path*` to `BACKEND_API_URL`.
- On Vercel, `NEXT_PUBLIC_API_BASE_URL=/api/v1` ensures `accessToken` and `refreshToken` cookies are stored as **first-party HttpOnly cookies** on the frontend domain so `src/proxy.ts` can protect routes reliably across browsers.
- Google Sign-In uses a full-page server-side OAuth 2.0 redirect flow (`/api/v1/auth/google/redirect` → Google → `/api/v1/auth/google/callback`), returning directly to `/` (or the original protected `?redirect=` path).

## Protected Routes (`src/proxy.ts`)

Unauthenticated users are redirected to `/login?redirect=<path>` for:

- `/doctors`, `/doctors/*`
- `/products`, `/products/*`
- `/specialties`, `/specialties/*`, `/specialists`, `/specialists/*`
- `/admin/*`, `/doctor/*`, `/patient/*`
- `/checkout/*`, `/slots/*`, `/profile/*`, `/appointments/*`

## Unified Portal Sidebar & Loading States

- A single swipeable `PortalSlideSidebar` serves both the main site and all `/doctor/*` & `/admin/*` views (role-gated via `RoleGuard`).
- `HealthcareLoader` (dual orbital ring + medical cross + ECG heartbeat animation) and `MedicalStatSpinner` provide consistent healthcare loading feedback across route transitions and dashboard queries.
