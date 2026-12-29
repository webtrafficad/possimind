POSSIMIND consolidated website build

Files: index.html, styles.css, script.js

Deployment: replace the three matching files in the root of the existing GitHub repository (main branch). Keep possimind-mark.png unchanged. Do not upload or run SQL. The existing Supabase project, users, database, Storage bucket and Auth settings are not changed by this package.

Included prototype data modules: Open-Meteo weather, OpenStreetMap/Overpass EV charging station map, and CoinPaprika crypto market inside FINANCE. These public endpoints are subject to provider terms, availability and rate limits. Verify commercial-use permissions and production limits before enabling paid Premium access.

Google OAuth and Apple sign-in are not configured by this package. No payment processing is enabled. Some categories are dashboard placeholders until their backend services are connected.


SPORT integration: uses the separate Cloudflare Worker at https://possimind-api.kokoaleksiev.workers.dev and the FOOTBALL_DATA_TOKEN Secret stored in that Worker. The browser never receives the provider token. Includes match fixtures and standings UI for supported competition codes. No Supabase schema or account data changes.
