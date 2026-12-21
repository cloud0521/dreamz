# Centralized DreamZ RSVP

The unified DreamZ site uses one server endpoint and one Google Apps Script web app for all four invitation designs. A single root `npm run dev` command builds the invitation modules in local integration mode, serves them through the main site, and mounts the shared `/api/rsvp` handler.

## Architecture

- One private [Responses workbook](https://docs.google.com/spreadsheets/d/1e0vA7TKsnaSTS7raOC6jN5r4Hv2zt180TR2Qy7USlaA/edit).
- One Apps Script source: [google-apps-script/Code.gs](google-apps-script/Code.gs).
- One web app deployment URL, stored as `RSVP_APPS_SCRIPT_URL`.
- One secret shared only between Apps Script Script Properties and DreamZ's server environment as `RSVP_PROXY_SECRET`.
- One Vercel function: `api/rsvp.js`, with shared validation and HMAC signing in `server/rsvpProxy.js`.
- One root Vite development middleware that invokes the same handler as the Vercel function.
- The signed design identifier and optional server-authorized event ID select the spreadsheet tab. Incoming requests cannot provide tab names.
- Customer invitations sharing a design use unique event IDs and dedicated tabs in this same workbook. Event IDs and tab names are configured server-side and mirrored in Apps Script Script Properties.

| Design ID | Workbook tab | Guests | RSVP fields stored |
| --- | --- | ---: | --- |
| `midnight-elegance` | `Midnight Elegant` | 1–10 named guests | Timestamp, Full Name, Attendance, Submission ID, Message |
| `timeless-ivory` | `Timess Ivory` | 1 reserved seat | Timestamp, Full Name, Attendance, Submission ID, Message, Guest Count |
| `burgundy-romance` | `Burgundy Romance` | 1 reserved seat | Timestamp, Full Name, Attendance, Submission ID, Message, Guest Count |
| `sage-garden` | `Sage Green and Gold` | 1–5 named guests | Timestamp, Full Name, Attendance, Submission ID, Message |

The Midnight tab already has response rows and the five expected headings. The other three tabs were empty when checked. On a first accepted RSVP, Apps Script creates only that design's header row. It does not clear or rewrite existing records. For a tab with an existing header row, the script requires the design's expected headings and stops without writing if they do not match.

## Update the existing working Apps Script deployment

Use the Apps Script project behind the current Midnight Elegance web app deployment so its existing `/exec` URL stays in use:

1. In the existing Apps Script project, replace `Code.gs` with the contents of [google-apps-script/Code.gs](google-apps-script/Code.gs), then save.
2. Keep the existing `RSVP_PROXY_SECRET` Script Property unchanged. Do not create or share a new secret.
3. Run `authorizeSpreadsheetAccess` once in the editor and approve its spreadsheet access request. This checks that the four existing tabs are present; it does not write RSVP data.
4. Select **Deploy → Manage deployments**, edit the existing web app deployment, choose **New version**, and deploy it. Keep the existing access setting so guests can submit without a Google account. The spreadsheet itself remains private, and the script rejects unsigned requests.
5. The deployment URL should remain the same. Confirm that the existing Vercel production environment already has `RSVP_APPS_SCRIPT_URL` and `RSVP_PROXY_SECRET`. If they match the existing Midnight setup, no new values or environment variables are needed. Redeploy DreamZ only if its server code or environment values changed.

The updated Apps Script accepts the current signed Midnight payload during migration, so the existing live invitation remains compatible while the unified site is updated. New requests from all four designs use the explicit design ID.

## Environment configuration

The root `.env.local` is the only local RSVP environment file. It contains the Apps Script endpoint and shared secret:

```dotenv
RSVP_APPS_SCRIPT_URL=https://script.google.com/macros/s/<existing-deployment-id>/exec
RSVP_PROXY_SECRET=<same-secret-already-stored-in-Apps-Script>
```

Do not prefix either variable with `VITE_`. Neither value belongs in app source or browser bundles. Every invitation sends to `/api/rsvp`; the server validates and signs the payload before forwarding it to Apps Script.

## Demo, local integration, and live modes

| Mode | How it is selected | Form behavior | Server policy |
| --- | --- | --- | --- |
| `demo` | Default for production builds (`npm run build`) and production API when no mode is set | Simulates the confirmation; sends no RSVP | API rejects writes |
| `integration` | Explicit `RSVP_SUBMISSION_MODE=integration` in root `.env.local` | Sends to the real shared API from all four invitation routes | Accepts same-origin localhost requests only |
| `live` | Explicit `RSVP_SUBMISSION_MODE=live` in Vercel at build and runtime | Routes configured event links to the API; public links without an event simulate | Requires HTTPS same-origin plus a valid event ID mapped server-side to one unique tab |

Root development and production builds default to demo mode. To intentionally test the Apps Script connection, set `RSVP_SUBMISSION_MODE=integration` in `.env.local`; accepted submissions write to the real workbook's existing design tab. Do not enter sample data without approval. Production `live` mode does not authorize every route: an RSVP writes only when its `?event=<UUID>` matches `RSVP_EVENT_MAP_JSON` and the same event map stored in Apps Script Script Properties. Public showcase/demo links without an event ID keep simulating even when the server is in live mode.

### Configure one customer event (same workbook)

Create a dedicated tab inside the existing private Responses workbook. Give it the exact column headings used by its design (the Apps Script creates the correct headers if the tab is blank). Generate a random UUID for the invitation URL, for example with PowerShell `[guid]::NewGuid().ToString()`, and use a different tab for every event, even when two couples chose the same design. Never put tab names, event maps, or secrets in frontend variables.

Add the same JSON map to the Vercel server environment variable `RSVP_EVENT_MAP_JSON` and the Apps Script project Script Property with that exact name. Example only (replace the sample ID and tab name):

```json
{
  "11111111-1111-4111-8111-111111111111": {
    "designId": "burgundy-romance",
    "sheetName": "Burgundy Client One",
    "maxGuests": 1
  }
}
```

Then serve that customer's invitation with `?event=11111111-1111-4111-8111-111111111111`. The event map allows only the listed design, tab, and guest cap; duplicate tab assignments and invalid mappings fail closed. Keep `RSVP_SUBMISSION_MODE=demo` until both maps, the destination tab, the Apps Script version, and Vercel deployment have been checked. Do not create a live test row without explicit approval.

## Validation and data safety

- The server and Apps Script both enforce an explicit design allowlist, guest-count/name/message limits, attendance values, request ID format, and the honeypot.
- Apps Script verifies the HMAC before using a design ID; it never accepts a caller-selected sheet name.
- A script lock makes duplicate detection and writes atomic. The same request ID is idempotent per design.
- Formula-like names and messages are stored as literal text.
- Apps Script rate-limits by source IP; internal failures return a generic message.
- Do not use the production form for a test. Local tests mock all tabs and make no network calls.

## Local checks

Run the isolated, no-network API and mapping suite:

```powershell
npm run test:rsvp
```

From the project root, start everything safely in demo mode with:

```powershell
Set-Location C:\Users\User\Desktop\DreamZ
npm run dev
```

Open the localhost address Vite prints, then use each design page's interactive invitation link. The root dev lifecycle builds the four modules in `dreamz-live` mode and serves them under the main DreamZ origin. All posts go to that root server's `/api/rsvp` middleware.

Local demo submissions do not reach the workbook. Only opt into `integration` when you have a real RSVP to save or have approval to create a live test record. The Apps Script URL must be running the centralized [Code.gs](google-apps-script/Code.gs); an older version will not understand the new design IDs.

## Legacy source archive

Obsolete per-invitation Apps Script and proxy copies were removed after the shared API and single `google-apps-script/Code.gs` implementation were confirmed as the active path.
