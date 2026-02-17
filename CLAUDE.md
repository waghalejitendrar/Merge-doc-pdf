# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

- `npm run dev` — Start dev server (Turbopack, http://localhost:3000)
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint (ESLint 9 flat config with next/core-web-vitals and next/typescript)

### Testing

- `npm test` — Run all tests with Jest
- `npm run test:watch` — Run tests in watch mode
- `npx jest path/to/test.ts` — Run a single test file
- `npx jest --testPathPattern="oauth"` — Run tests matching a pattern
- Config: `jest.config.ts` (ts-jest transform, `@/*` alias, jsdom environment)
- Setup: `jest.setup.ts` (imports `@testing-library/jest-dom`)
- Tests live in `__tests__/` mirroring the app structure

### Testing Conventions

- API route tests must use `@jest-environment node` pragma at the top of the file
- Mock `window.matchMedia` in any test that uses it (jsdom doesn't provide it)
- Server component tests: call the async component function, then render the resolved JSX
- Mock `next/link` as a plain anchor in component tests that use navigation

## Architecture

Next.js 16 App Router project using React 19, TypeScript (strict mode), and Tailwind CSS v4.

### Path Aliases

`@/*` maps to the project root (configured in `tsconfig.json`).

### Routing Structure

- `/` — Landing page
- `/admin` — Admin section (has its own layout with "Admin Panel" header)
- `/users` — User section with OAuth login flow
- `/shopping` — Product listing fetched server-side from FakeStore API
- `/about`, `/contact` — Static pages
- `/api/auth/callback` — OAuth callback API route (GET handler)

**When creating a new page, always add a navigation link to it in `app/components/Header.tsx`.**

### OAuth Authentication Flow

- `lib/oauth.ts` — Core OAuth utilities: `generateAuthorizationUrl`, `exchangeCodeForToken`, `getUserInfo`. Configured via `OAuthConfig` interface.
- `app/users/login.tsx` — Client component that initiates OAuth flow with CSRF state stored in `sessionStorage`.
- `app/api/auth/callback/route.ts` — Receives OAuth callback, validates authorization code. Token exchange is stubbed (TODO).
- Environment variables for OAuth are defined in `.env.local` (see `.env.local.example`). Client-side vars use `NEXT_PUBLIC_` prefix.

### Server vs Client Components

- Server components: `app/shopping/page.tsx` (async data fetching from external API)
- Client components (marked `'use client'`): `app/users/login.tsx`, `app/shopping/product-details.tsx`, `hooks/useThemePreference.ts`

### Reusable Components

- `app/components/Button.tsx` — Button with variants (`primary`, `secondary`, `outline`, `black`, `white`) and sizes (`sm`, `md`, `lg`)
- `app/components/Header.tsx` — Site-wide navigation header (rendered in root layout)

## Styling

Tailwind CSS v4 via `@tailwindcss/postcss`. Light/dark theme uses CSS custom properties (`--background`, `--foreground`) in `globals.css` with `prefers-color-scheme`. Geist font family loaded via `next/font/google` as CSS variables `--font-geist-sans` and `--font-geist-mono`.
