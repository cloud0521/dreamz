# DreamZ Invites

DreamZ is a modular React Router platform with four independently lazy-loaded invitation designs: Burgundy Romance, Timeless Ivory, Sage Garden, and Midnight Elegance. One application, one Vite server, and one centralized RSVP service serve the catalog and interactive invitations.

## Start the platform

From the repository root:

```powershell
npm ci
npm run dev
```

Open the address Vite prints. Invitation modules load through the same app, and RSVP forms use the shared `/api/rsvp` middleware. Development defaults to `demo`, so trying a form cannot write to the real workbook. To deliberately test the live Apps Script integration, set `RSVP_SUBMISSION_MODE=integration` in `.env.local`; submissions then write to the real workbook and must not be used for test data without approval.

## Build and verify

```powershell
npm run test:rsvp
npm run build
npm run preview
```

Production builds default to demo mode. Public invitation links without a valid configured event ID simulate RSVP confirmation; they never send data to the workbook. Live submissions require `RSVP_SUBMISSION_MODE=live`, a signed event ID in the invitation URL, and a matching server-side event map to a dedicated tab in the existing workbook. Never map two events to the same tab. See [GOOGLE_SHEETS_RSVP.md](GOOGLE_SHEETS_RSVP.md) before enabling customer invitations.

## Platform architecture

- `src/` contains the main DreamZ site, centralized routes, shared UI, data registry, and central styles.
- `src/designs/<slug>/` contains a lazy-loaded invitation module, its components, styles, theme, animations, and design-specific source assets. CSS is scoped to a route wrapper, so each design keeps its visual system within the shared document.
- `public/design-assets/<slug>/` contains public design assets; `public/shared/invitations/` holds the deduplicated shared wedding music file.
- `api/rsvp.js` is the Vercel handler; `server/rsvpProxy.js` validates, signs, and forwards submissions.
- `google-apps-script/Code.gs` is the single Apps Script source. It routes allowlisted designs to the existing workbook tabs.
- Supabase dependencies, clients, and SQL migration files have been removed. Google Apps Script and Sheets are the only RSVP backend.

The public design registry lives in `src/data/designs.ts`. Server-side RSVP tab mappings live separately in `server/rsvpProxy.js` and `google-apps-script/Code.gs` so visitors cannot choose arbitrary sheet tabs.

## RSVP configuration

Copy the server-only values into the root `.env.local`:

```dotenv
RSVP_APPS_SCRIPT_URL=
RSVP_PROXY_SECRET=
```

Never prefix these with `VITE_`. See [GOOGLE_SHEETS_RSVP.md](GOOGLE_SHEETS_RSVP.md) for the existing deployment, tab names, security model, and setup. RSVP mock tests do not contact Apps Script or write rows.

## RSVP and admin status

DreamZ has no admin API or admin login. Midnight Elegance's existing “dashboard” is only a navigation page directing the owner to the private workbook. External Supabase projects were not changed.

## Add an invitation design

See [docs/ADDING_INVITATIONS.md](docs/ADDING_INVITATIONS.md) for the module, registry, route, build, and RSVP mapping steps. See [INVITATION_HOSTING.md](INVITATION_HOSTING.md) for route, isolation, and deployment details.
