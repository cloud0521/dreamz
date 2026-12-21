# Invitation modules and hosting

DreamZ is one React Router application with one HTML document and one Vite configuration. The public catalog routes are prerendered and indexable. Interactive invitations are lazy-loaded React modules under `src/designs/<slug>` at the existing public URLs.

## Public routes

| Design | Showcase | Interactive invitation |
| --- | --- | --- |
| Burgundy Romance | `/designs/burgundy-romance` | `/designs/burgundy-romance/burgundy-romance-app` |
| Timeless Ivory | `/designs/timeless-ivory` | `/designs/timeless-ivory/timeless-ivory-app` |
| Sage Garden | `/designs/sage-garden` | `/designs/sage-garden/sage-garden-app` |
| Midnight Elegance | `/designs/midnight-elegance` | `/designs/midnight-elegance/midnight-elegance-app` |

`src/pages/InvitationPage.tsx` loads only the module matching the requested slug. A PostCSS Vite plugin scopes each module's selectors, custom properties, and keyframes under `.dreamz-design--<slug>`. This keeps their separate visual systems in the shared document without standalone applications. Sage Garden's document-level behavior is scoped to its wrapper; its RSVP portal renders into the wrapper's portal host. Public assets are kept under `public/design-assets/<slug>` and shared music is stored once under `public/shared/invitations`.

Animation code imports the shared `framer-motion` package directly; the thin `motion` wrapper was removed. `framer-motion` is excluded from Vite dependency prebundling in development because the optimizer created a second React hook dispatcher in the route module. The dev browser check passes with the shared React instance and animations unchanged.

Vercel builds from the repository root and serves `build/client`. Invitation deep links rewrite to the SPA fallback and receive `X-Robots-Tag: noindex, follow`. Showcase pages remain prerendered with their canonical URLs and are listed in the sitemap. Existing host redirects and security/cache headers remain in `vercel.json`.

## Local development

```powershell
Set-Location C:\Users\User\Desktop\DreamZ
npm ci
npm run dev
```

This starts the entire site and all invitation modules from one Vite server. The server mounts the same `/api/rsvp` handler used by the Vercel function. Development and production default to `RSVP_SUBMISSION_MODE=demo`; RSVP forms simulate success and never reach the workbook. Set `RSVP_SUBMISSION_MODE=integration` in `.env.local` only when intentionally saving an actual RSVP to Apps Script. Production `live` mode accepts writes only for event IDs present in the server event map and Apps Script Script Properties; public demo links without an event continue to simulate. See [GOOGLE_SHEETS_RSVP.md](GOOGLE_SHEETS_RSVP.md) for per-event setup.

The server enforces demo mode independently of the browser flag, validates design and event mappings, and forwards only in integration or authorized live mode. The frontend flag selects the confirmation experience; it does not authorize workbook access.

## Production deployment checklist

The repository's [vercel.json](vercel.json) runs `npm run build`, publishes `build/client`, serves prerendered HTML, and rewrites only interactive invitation routes to the SPA fallback. Root `package.json` requires Node `>=22.12.0`; select Node 22 or newer in the Vercel project. Keep the Vercel project root at the repository root.

Configure these server-side variables in Vercel; do not create `VITE_` versions:

| Variable | Production portfolio / demos | Customer RSVP production |
| --- | --- | --- |
| `RSVP_APPS_SCRIPT_URL` | Existing Apps Script `/exec` URL | Same existing URL |
| `RSVP_PROXY_SECRET` | Existing shared secret | Same existing secret |
| `RSVP_SUBMISSION_MODE` | `demo` (safe default) | `live`, only after the event map is ready |
| `RSVP_EVENT_MAP_JSON` | `{}` or unset | Server-side map for active customer events |

Keep Vercel Preview set to `demo`. `live` is safe for a mixed portfolio/customer site because a form can reach the live API only with an event UUID in its URL, and the server rejects IDs missing from its map. Mirror every live mapping exactly in the Apps Script Script Property `RSVP_EVENT_MAP_JSON`. Each event must use its own tab in the one Responses workbook. Follow the mapping example in [GOOGLE_SHEETS_RSVP.md](GOOGLE_SHEETS_RSVP.md).

Before deployment, update the existing Apps Script project rather than creating another one: paste the repository's `google-apps-script/Code.gs`, retain its `RSVP_PROXY_SECRET`, add the event map Script Property, run `authorizeSpreadsheetAccess`, then use **Deploy → Manage deployments → Edit → New version → Deploy**. The spreadsheet itself remains private. Confirm the web app `/exec` URL is unchanged and that every mapped tab exists with the design's expected column headings. Local changes alone do not update the deployed Apps Script version.

Then redeploy DreamZ from the existing Vercel project. Before enabling any customer event, verify the homepage, collection, showcase, invitation app, sitemap, and robots routes on the deployed domain. A GET to `/api/rsvp` should return a non-cacheable JSON `405`; demo RSVP links must never create sheet rows. Only perform an approved real RSVP integration test after the customer tab, matching maps, Apps Script version, and Vercel deployment are confirmed.

## Rollback

Keep the prior Vercel deployment available. If a site release fails, promote the prior known-good Vercel deployment; do not delete or modify the workbook. If the Apps Script version is the cause, use **Deploy → Manage deployments → Edit** to select the prior known-good version, then redeploy the matching Vercel version if necessary. Roll back the API and Apps Script as a compatible pair: an old Apps Script version may not understand design/event signatures from a new API. Leave environment secrets and existing response rows untouched during rollback.

## Add a design

Follow [docs/ADDING_INVITATIONS.md](docs/ADDING_INVITATIONS.md). Add a module under `src/designs/<slug>`, register it in the centralized design registry and route module map, add showcase metadata and assets, and register the RSVP allowlist in both the central server and Apps Script before enabling submissions.

## Current inventory and historical sources

The active platform contains the four wedding design modules listed above. Blue Rose was removed from the public catalog, and Christening work remains deferred. Supabase dependencies, client code, and SQL migrations were removed. Obsolete per-design RSVP/API copies and standalone invitation HTML/Vite entry points were removed after the centralized replacements were verified.
