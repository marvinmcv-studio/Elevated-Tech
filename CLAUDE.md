# Elevated Tech: project instructions

## Deployment (standing instruction from Marvin)

**Always deploy to Vercel after pushing, without asking.** Every time changes are committed and pushed, they must end up deployed on Vercel.

- Vercel team: `marvinmcv-svgs-projects` (`team_oJjp2m4ndYj0sRVbnyFFjypE`)
- Vercel project: `elevated-tech` (`prj_3E7WOmGyjGB5YvZ7p4TK7L0S5Lix`), framework `nextjs`
- The project is **linked to GitHub** (`marvinmcv-svg/Elevated-Tech`), so every push deploys automatically. Don't create a second deployment by hand. After pushing, use `list_deployments` (filter by `sha`) to find the automatic deployment and check it reaches `READY`.
- Only if no deployment appears for the pushed commit within a couple of minutes, deploy manually with `create_deployment`, using `gitSource` `{ type: "github", org: "marvinmcv-svg", repo: "Elevated-Tech", ref: "<branch>" }` and `target: "production"`.
- If a build fails, read the build logs, fix the problem, then push again.
- Production URL: https://elevated-tech.vercel.app

## Cloudflare (standing instruction from Marvin)

**Never ask Marvin for a Cloudflare API token** and never call `request_credential` for
`api.cloudflare.com`. Use the `cloudflare-deploy` skill (`.claude/skills/cloudflare-deploy/SKILL.md`):
it mints a 30-minute deploy token through the authorized Cloudflare MCP connector, deploys, then revokes it.

- The site also runs on Cloudflare Workers via vinext (`vite.config.ts`, `cloudflare.config.ts`),
  alongside the Next.js build Vercel uses. Account `17f77489683dc7bd09fdb89cd6738412`, Worker `elevated-tech`.
- Deploy: `CLOUDFLARE_API_TOKEN=<minted> CLOUDFLARE_ACCOUNT_ID=<account> npm run deploy:vinext`
- URL: https://elevated-tech.marvinmcv.workers.dev
- Check the Worker still builds before pushing: `npm run build:vinext`. It overwrites `.next/types/routes.d.ts`,
  so run `npm run build` again before `npm run typecheck` (Vercel builds from a clean clone, so it is unaffected).

## Before pushing

```bash
npm run typecheck && npm run lint && npm run build
```

See README.md for the architecture overview and the launch placeholder checklist.
