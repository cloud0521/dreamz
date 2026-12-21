# Adding an invitation design

1. Add the design's components, configuration, styles, animations, and source assets under `src/designs/<slug>/`. Export a React module from `DesignModule.tsx`; do not add another HTML or React entry point.
2. Add public showcase metadata to `src/data/designs.ts` and register the module in the `modules` map in `src/pages/InvitationPage.tsx`. The interactive URL convention is `/designs/<slug>/<slug>-app`.
3. Keep public design-specific assets under `public/design-assets/<slug>/` and reference them through `import.meta.env.BASE_URL`. Add any intentional CSS root rules under the design stylesheet; the Vite PostCSS plugin scopes selectors, variables, and keyframes to `.dreamz-design--<slug>`.
4. Add a strict RSVP schema and tab mapping to `server/rsvpProxy.js` and `google-apps-script/Code.gs`. The browser sends a design ID; server and Apps Script allowlists choose the sheet tab.
5. Run `npm run test:rsvp`, `npm run build`, and `npm run dev` from the repository root. Integration mode sends to the live workbook; use `RSVP_SUBMISSION_MODE=demo` for local UI-only checks. Never submit a real test RSVP unless its row is intended.

The central router lazy-loads only the requested invitation module. Dependency installation, CSS processing, environment variables, the RSVP API, and deployment are shared. Avoid document-wide state changes where possible; when a design needs portals, render them into a host inside its wrapper so its CSS remains isolated.

Google Sheets and Apps Script have service quotas and are suited to modest event RSVP traffic, not unbounded transactional workloads. Review quotas and response volume as the service grows.
