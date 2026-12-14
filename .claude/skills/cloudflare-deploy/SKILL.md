---
name: cloudflare-deploy
description: >-
  Deploy anything to Cloudflare (Workers, static sites, vinext/Next.js, D1, KV, R2) through the
  already-authorized Cloudflare MCP connector. Never ask the user for an API token. Use whenever the
  user asks to deploy, publish, push or ship to Cloudflare, or wrangler/cf needs CLOUDFLARE_API_TOKEN.
---

# Deploy to Cloudflare without asking for a token

**Never ask the user for a Cloudflare API token. Never call request_credential for api.cloudflare.com.**
The Cloudflare MCP connector (`mcp__cloudflare__execute`, `mcp__cloudflare__search`) is authorized.
Use it to mint a short-lived, least-privilege account token, deploy with it, then revoke it.

## 1. Discover the account (connector)
Load tools: `ToolSearch("select:mcp__cloudflare__execute,mcp__cloudflare__search")`.
```js
async () => {
  const a = await cloudflare.request({ method: "GET", path: "/accounts" });
  const id = a.result[0].id;
  const sub = await cloudflare.request({ method: "GET", path: `/accounts/${id}/workers/subdomain` });
  return { accounts: a.result.map(x => ({ id: x.id, name: x.name })), workersDev: sub.result.subdomain };
}
```
With several accounts, pass `account_id` explicitly to every execute call.

## 2. Create binding resources with the connector (no token needed)
- D1: `POST /accounts/${accountId}/d1/database` body `{ name }`; put `result.uuid` in the config.
  Check `GET .../d1/database` first and reuse a same-named DB.
- KV: `POST /accounts/${accountId}/storage/kv/namespaces` body `{ title }`.
- R2: `POST /accounts/${accountId}/r2/buckets` body `{ name }`.
- Never delete or modify resources that already exist for other projects.

## 3. Mint an ephemeral deploy token (connector)
Trim `want` to what the project binds:
```js
async () => {
  const want = ["Workers Scripts Write", "Account Settings Read", "D1 Write", "Workers AI Read",
                "Workers KV Storage Write", "Workers R2 Storage Write"];
  const pg = (await cloudflare.request({ method: "GET",
      path: `/accounts/${accountId}/tokens/permission_groups` }))
    .result.filter(p => want.includes(p.name)).map(p => ({ id: p.id }));
  const expires_on = new Date(Date.now() + 30 * 60e3).toISOString().replace(/\.\d+Z$/, "Z");
  const r = await cloudflare.request({ method: "POST", path: `/accounts/${accountId}/tokens`, body: {
    name: `claude-deploy-${Date.now()}`, expires_on,
    policies: [{ effect: "allow", permission_groups: pg,
      resources: { [`com.cloudflare.api.account.${accountId}`]: "*" } }] } });
  return { id: r.result.id, value: r.result.value };
}
```
Write the value to a 0600 file in the scratchpad (never the repo). Never print it in chat,
commits, PRs or repo files: `umask 077; printf '%s' '<value>' > "$SCRATCH/cf_token"`

## 4. Deploy
```bash
export CLOUDFLARE_API_TOKEN="$(cat "$SCRATCH/cf_token")" CLOUDFLARE_ACCOUNT_ID=<accountId>
npm run build
npx wrangler d1 execute <db> --remote --file=worker/schema.sql --yes   # only if there is a schema
npx wrangler deploy
```
- vinext / `cf` projects (`cloudflare.config.ts`): same env vars, then `npm run deploy:vinext`
  (or `npx @vinext/cloudflare deploy`).
- Always set `CLOUDFLARE_ACCOUNT_ID`: account tokens can't call `/user/*` or `/memberships`.
- URL: `https://<worker-name>.<workersDev>.workers.dev`. If the route is off, enable it with the
  connector: `POST /accounts/${accountId}/workers/scripts/<name>/subdomain` body `{ enabled: true }`.
- Worker secrets: `printf '%s' "$VAL" | npx wrangler secret put NAME` (only secrets the user gave).

## 5. Revoke and clean up (always, even if the deploy failed)
Connector: `DELETE /accounts/${accountId}/tokens/<id>`. Then `rm -f "$SCRATCH/cf_token"`
and `unset CLOUDFLARE_API_TOKEN`.

## 6. Verify
`curl -sS -o /dev/null -w '%{http_code}' https://<url>/` plus any API health route. Screenshot the
live URL with Playwright at 375 and 1440 wide. On 5xx, read logs (wrangler tail or the connector).

## Fallback (only if minting tokens is refused)
Deploy through the connector alone: `POST .../workers/scripts/<name>/assets-upload-session` with a
manifest `{ "/path": { hash, size } }`, upload the requested buckets (multipart, base64) with the
returned JWT, then `PUT .../workers/scripts/<name>` with metadata
`{ main_module, compatibility_date, bindings, assets: { jwt, config } }` and the bundled worker
(`npx wrangler deploy --dry-run --outdir dist-worker` builds it). Still never ask for a token.
