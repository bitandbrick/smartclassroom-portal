# Smart Classroom Portal — Marketing Website

Google Classroom grades, in Smart Classroom Portal, every 30 minutes.

---

## What this is

A marketing website for Smart Classroom Portal, a hosted integration that syncs Google Classroom courses, rosters, and grades into student records automatically. Built with React + MUI v6 frontend and a Supabase Edge Function backend for capturing demo requests.

---

## Running locally

### Prerequisites

- Node.js 18+
- A Supabase project (already provisioned — credentials in `.env`)

### Frontend

```bash
npm install
npm run dev
```

The dev server proxies `/api` to the deployed Supabase edge function. No local backend server needed.

### Environment variables

The following must be in `.env`:

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous/public key |

These are pre-populated in the project `.env`. Do not commit them to a public repository.

---

## Backend (Supabase Edge Function)

The backend is a single Supabase Edge Function (`supabase/functions/api/index.ts`) with three endpoints:

### `POST /api/leads`

Captures a demo request. Body (JSON):

```json
{
  "name": "Your Name",
  "email": "you@school.edu",
  "school": "Greenfield Academy",
  "role": "Business Manager",
  "size": "150–500",
  "current_stack": "Google Classroom, ERPNext, spreadsheets",
  "message": "Optional note"
}
```

Returns `{"ok": true}` on success. Rate-limited to 5 requests per IP per hour; returns 429 with a displayable error message on exceed.

### `GET /api/leads`

Returns all leads, newest first. Protected by bearer token.

```bash
curl -H "Authorization: Bearer YOUR_LEADS_TOKEN" \
  https://YOUR_PROJECT.supabase.co/functions/v1/api/leads
```

### `GET /api/health`

```bash
curl https://YOUR_PROJECT.supabase.co/functions/v1/api/health
# → {"ok":true}
```

---

## Setting `LEADS_TOKEN`

The `LEADS_TOKEN` controls access to `GET /api/leads`. Without it, that endpoint returns 401 to every request.

To set it, use the Supabase dashboard:

1. Go to **Edge Functions** → **api** → **Secrets**
2. Add a secret named `LEADS_TOKEN` with a long random value (e.g. `openssl rand -hex 32`)

Or via the Supabase CLI (if available):

```bash
supabase secrets set LEADS_TOKEN=$(openssl rand -hex 32)
```

Keep this value out of version control. It is not in `.env` — it lives only in the Supabase secrets store.

---

## Fetching leads with curl

```bash
curl -s \
  -H "Authorization: Bearer YOUR_LEADS_TOKEN" \
  "https://YOUR_PROJECT.supabase.co/functions/v1/api/leads" \
  | jq .
```

---

## Deployment

The frontend builds to a static site. Deploy with:

```bash
npm run build
# dist/ can be deployed to any static host (Netlify, Vercel, Cloudflare Pages, etc.)
```

The edge function is already deployed to Supabase. To redeploy after changes to `supabase/functions/api/index.ts`, use the Supabase MCP tool or the Supabase CLI:

```bash
supabase functions deploy api
```

---

## Before going live checklist

- [ ] `LEADS_TOKEN` set to something long and random — not committed to version control
- [ ] `EMAIL` and `DOMAIN` in `src/content.js` updated to real values
- [ ] Real privacy policy and terms of service replacing the stub pages
- [ ] `BOOKING_URL` in `src/content.js` set to Calendly / Cal.com URL (or left empty to hide the button)
- [ ] Someone reading `info@smartclassroom.wiki` (or whatever `EMAIL` is set to)
- [ ] Trademark phrasing reviewed against Google's and Frappe's brand guidelines
- [ ] ROI calculator assumptions reviewed before a sales call

---

## Content management

Everything copy-like lives in two files:

- `src/content.js` — prices, features, FAQs, form options, footer copy, trademark notice
- `src/copy_deck.md` — reference for the full written copy (components use `content.js`, not this file directly)

To rebrand entirely, change `BRAND`, `DOMAIN`, `EMAIL`, and `BOOKING_URL` at the top of `content.js`.

---

## Technology

- **React 19** + **TypeScript**
- **MUI v7** (Material UI) — sole component library
- **react-router-dom** — client-side routing
- **Vite** — build tool and dev server
- **Supabase** — Postgres database (leads table) + Edge Function (API)
- **Fonts**: Newsreader (display), IBM Plex Sans (body), IBM Plex Mono (mono) — loaded from Google Fonts

No other runtime dependencies.
