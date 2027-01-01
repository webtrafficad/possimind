# POSSIMIND site/API Worker separation

This repository contains two independent Cloudflare Workers. Both Cloudflare Worker Builds projects may use this repository and the `main` branch, but each must deploy with its own Wrangler configuration.

## Website Worker: `possimind`

In Cloudflare > Workers & Pages > `possimind` > Settings > Builds, keep:
- Repository: `webtrafficad/possimind`
- Production branch: `main`
- Root directory: `/`
- Build command: empty / None
- Deploy command: `npx wrangler deploy --config wrangler-site.jsonc`

The dedicated config publishes only the files in `site/` as static assets. It must not use the root `wrangler.jsonc`.

## API Worker: `possimind-api`

Keep the existing root `wrangler.jsonc` and `worker.js` configuration:
- Worker name: `possimind-api`
- Deploy command: `npx wrangler deploy`
- Keep the existing API Worker secrets and bindings unchanged.

## Safety

- Do not delete or rename either Worker.
- Do not change DNS, routes, Supabase settings, PayPal settings, or secrets as part of this separation.
- Deploy the website Worker only after this PR is merged and the website project's deploy command is changed as above.
- Verify `https://possimind.eu` and `https://possimind-api.kokoaleksiev.workers.dev` separately after deployment.
