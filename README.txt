POSSIMIND consolidated website build

Files: index.html, styles.css, script.js

Deployment: replace the three matching files in the root of the existing GitHub repository (main branch). Keep possimind-mark.png unchanged. Do not upload or run SQL. The existing Supabase project, users, database, Storage bucket and Auth settings are not changed by this package.

Included prototype data modules: Open-Meteo weather, OpenStreetMap/Overpass EV charging station map, and CoinPaprika crypto market inside FINANCE. These public endpoints are subject to provider terms, availability and rate limits. Verify commercial-use permissions and production limits before enabling paid Premium access.

Google OAuth and Apple sign-in are not configured by this package. No payment processing is enabled. Some categories are dashboard placeholders until their backend services are connected.


Dashboard layout update: The signed-in dashboard now places WELCOME, MY PROFILE and MY PLAN in one compact horizontal row, with the eight categories directly underneath. Existing Supabase IDs and account-related handlers are preserved. This is a front-end layout update only; it does not activate payments or Premium entitlements.

DAILY & WORK first integration: The dashboard now includes personal task creation, listing, completion and deletion using the existing Supabase `tasks` table and the signed-in user's RLS scope. It also looks up or creates a `DAILY & WORK` row in the existing `categories` table. No SQL migration is included or required by this front-end change. The integration assumes the previously created schema fields: tasks(id,user_id,category_id,title,description,status,due_at,created_at) and categories(id,user_id,name,icon,sort_order,created_at). Calendar synchronization and scheduled push reminders are not enabled.

Still pending configuration: SPORT requires a provider API token and a server-side Cloudflare Worker secret; AI ASSISTANT requires an OpenAI API key stored only as a Worker secret; LIFE requires a separate private document Storage bucket and access policies. These services remain clearly marked as not connected until those credentials and server-side settings are configured. Do not put secret keys in script.js or commit them to GitHub.


Update layered on the supplied v9 baseline: SPORT module now uses the existing POSSIMIND API Worker endpoints (/api/matches and /api/standings), with competition selector and 13-language SPORT labels. Profile editing now opens in a centered modal overlay with internal scrolling, close button, backdrop click and Escape support. Existing Supabase account/data logic and all original modules are retained.


Responsive dashboard refinement:
- Desktop and mobile top cards now use equal-height layout rules; mobile welcome text scales down without splitting words unnecessarily.
- Upgrade is aligned to the right inside YOUR PLAN.
- Notification bell and unread count remain on one horizontal line.
- SPORT Standings uses a dark surface with high-contrast cyan text and border.

DAILY & WORK calendar:
- Added a month calendar view based on the user's existing Supabase `tasks` rows and their `due_at` values.
- Calendar month navigation and day selection are client-side; selecting a day fills the existing task due-date field.
- Creating, completing, and deleting tasks continues to use the existing `tasks` table and the authenticated user's RLS policies.
- No new table, SQL migration, external calendar provider, or scheduled push notifications are introduced. This is a Supabase-backed task calendar, not a separate events/reminders service.
- The task form labels are translated for Bulgarian and English; other interface translations remain as already present in the supplied build and should be completed in the next localization pass.


Final navigation and usability refinement:
- Clicking the POSSIMIND logo/name from the signed-in dashboard returns to the public landing page without signing out or clearing the Supabase session.
- The Dashboard navigation link remains available on the public landing page while a session is active and returns to the signed-in dashboard.
- The DAILY & WORK calendar is collapsed by default and opens/closes with a dedicated Show calendar / Hide calendar control. Task form and task list remain visible.
- Google Play and Apple App Store badges use proper vector marks and are non-clickable Coming Soon indicators. They do not point to placeholder destinations.
- No Supabase schema, account, storage, or user data changes are included.


December 29 navigation and mobile refinement (based on the supplied latest files):
- Public-page navigation from the POSSIMIND brand now preserves the authenticated has-session UI state while hiding the dashboard; the Dashboard link remains available and reopens the existing Supabase session.
- The sign-in/sign-out button continues to follow the actual Supabase session; no sign-out is performed by brand navigation.
- Mobile dashboard top cards now use a readable full-width welcome card with two balanced plan/profile cards below.
- App Store and Google Play marks use store-style lockups and official platform wording without Coming soon labels. They remain non-clickable because the app listings do not exist yet; no placeholder URLs are added.
- The collapsible calendar and existing Supabase data/auth logic are retained. No SQL, schema, user, storage or account changes are included.
