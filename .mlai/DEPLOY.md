# Deploy

- GitHub repo: https://github.com/gr2922005-hub/raja-usman-portfolio (branch `main`). Remote `origin` is set to this URL; push signs in with `$GITHUB_TOKEN` from the Vault.
- Deploy target is Vercel. Two ways: the user imports the repo at vercel.com, or a deploy runs here once `VERCEL_TOKEN` is saved in the Vault (`npx vercel@latest deploy --yes --token "$VERCEL_TOKEN"` for preview after `npm run build`).
- Before going public, set Vercel env vars `ADMIN_PASSWORD` and `ADMIN_SECRET` (signing key for the login cookie). Without them the default password `usman2024` from lib/auth.ts is active.
- `npx tsc --noEmit && npm run build` must pass with the dev server stopped (the dev server shares `.next` and the build fails otherwise).
