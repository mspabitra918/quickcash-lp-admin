# QuickCash Admin

A separate Next.js 15 + TypeScript + Tailwind CSS admin console for the QuickCash API.

## Features
- Admin login, session restore, refresh-token rotation and logout
- Dashboard statistics loaded from `GET /api/v1/admin/dashboard`
- Paginated leads table with search, duplicate filter and state/purpose filters
- Lead detail view with consent, attribution and submission metadata
- Responsive green-and-white fintech interface
- Configurable backend URL and centralized API client

## Requirements
- Node.js 20.9+
- The QuickCash backend running and its admin endpoints enabled

## Run locally
```bash
cp .env.example .env.local
# Set NEXT_PUBLIC_API_BASE_URL to your API origin (no trailing slash)
npm install
npm run dev
```
Open http://localhost:3000.

## API integration
The app calls these endpoints:
| Method | Path | Purpose |
|---|---|---|
| POST | `/api/v1/admin/login` | Sign in |
| POST | `/api/v1/admin/refresh` | Rotate refresh token |
| POST | `/api/v1/admin/logout` | End session |
| GET | `/api/v1/admin/me` | Current admin |
| GET | `/api/v1/admin/dashboard` | Dashboard statistics |
| GET | `/api/v1/admin/leads` | List leads |
| GET | `/api/v1/admin/leads/:id` | Lead details |

The API client accepts common response envelopes (`accessToken`, `access_token`, `token`, `admin`, `user`, `stats`, `data`, `leads`, `lead`). It sends `credentials: "include"` so an HttpOnly refresh cookie can be used. Access tokens are kept in memory, not localStorage. On a 401, one refresh attempt is made and the original request is retried.

### Backend contract assumptions
- Login accepts `{ "email": "...", "password": "..." }`.
- Refresh and logout accept POST requests. If your backend requires a JSON body, update `src/lib/api.ts`.
- The login response should include an access token in one of the supported token fields, or the backend should set an authenticated cookie.
- List query parameters are `page`, `limit`, `search`, `state`, `loanPurpose`, and `isDuplicate`. Adjust `buildLeadQuery()` in `src/lib/api.ts` if your API uses different names.
- Dashboard values are read flexibly from `stats`, `dashboard`, or the root response. Map your exact backend keys in `src/lib/normalize.ts` if needed.
- If frontend and backend use different origins, configure backend CORS to allow the frontend origin and credentials. Cookies need appropriate `SameSite`/`Secure` settings for your deployment.

## Security notes
- Do not expose the admin registration endpoint publicly in this UI. Bootstrap the first admin through a protected operational workflow.
- Use HTTPS in production. Keep refresh tokens in Secure, HttpOnly cookies on the backend; do not put refresh tokens in browser storage.
- Lead details contain personal information. Restrict admin access, audit access, and avoid logging full lead payloads.
- DOB and monthly income are displayed only on the protected detail screen. The example response values supplied during planning are not bundled as sample records.
- The sample `LEGAL_APPROVAL_REQUIRED` consent strings are shown verbatim; obtain legal review before relying on consent language.

## Build
```bash
npm run build
npm start
```

## Project structure
```text
src/
  app/                  App Router pages and global styles
  components/           Dashboard, shell, table and detail UI
  lib/                  API client, auth context, normalization and types
```
