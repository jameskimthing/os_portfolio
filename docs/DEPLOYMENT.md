# Deployment Guide — os_portfolio

This site is a fully static SvelteKit build. It is built directly on the VPS and served by Caddy.

## Files generated for deployment

- `deploy.sh` — run on the VPS to pull, build, and sync to the web root.
- `Caddyfile.portfolio` — Caddy site block for `portfolio.jkim.app`.
- `DEPLOYMENT.md` — this file.

## VPS prerequisites

- **Node.js** 18.13+ (Node 20+ recommended; required by SvelteKit 2 / Vite 5).
- **pnpm** (latest stable is fine; the repo uses `pnpm-lock.yaml`).
- **git**
- **rsync** (optional but preferred; `deploy.sh` falls back to `rm + cp`).
- **Caddy v2** already running and serving other sites.

## One-time setup

1. Clone the repo to the VPS (default location is `/opt/os_portfolio`):

   ```bash
   sudo mkdir -p /opt
   sudo git clone <repo-url> /opt/os_portfolio
   cd /opt/os_portfolio
   ```

2. Make the deploy script executable:

   ```bash
   chmod +x deploy.sh
   ```

3. Create the web root:

   ```bash
   sudo mkdir -p /var/www/portfolio.jkim.app
   ```

4. If `pnpm install` fails because of esbuild build-script approval, run once:

   ```bash
   pnpm approve-builds esbuild
   ```

   Then rerun `deploy.sh`.

5. Point DNS for `portfolio.jkim.app` to the VPS IP (A/AAAA records).

## One-time Caddy configuration

Add the portfolio site to your existing main `Caddyfile`. Either import the generated block:

```caddyfile
import /opt/os_portfolio/Caddyfile.portfolio
```

or paste the contents of `Caddyfile.portfolio` directly.

Then validate and reload Caddy:

```bash
sudo caddy validate --config /etc/caddy/Caddyfile
sudo caddy reload --config /etc/caddy/Caddyfile
# or, if Caddy is managed by systemd:
# sudo systemctl reload caddy
```

Caddy will automatically provision a TLS certificate for `portfolio.jkim.app` via Let's Encrypt once DNS resolves.

## Deploy workflow

After the one-time setup, deploying is one command:

```bash
cd /opt/os_portfolio && ./deploy.sh
```

No Caddy reload is required for content-only changes — Caddy serves the directory live.

## How it works

- `git pull --ff-only` updates the repo.
- `pnpm install --frozen-lockfile` installs exact dependencies.
- `pnpm build` prerenders the root route and emits `build/` with `index.html` as the SPA fallback.
- `rsync -a --delete --checksum build/ /var/www/portfolio.jkim.app/` copies the build, deletes stale files, and preserves permissions.

## Caching / SPA behavior

- Hashed assets under `/_app/immutable/*` are cached for one year.
- `index.html` is served for any unmatched path (`try_files`) and is marked `no-cache`.
- Caddy handles gzip/zstd compression automatically.

## Rollback

To roll back to a previous commit:

```bash
cd /opt/os_portfolio
git checkout <prev-commit>
./deploy.sh
```

Because `rsync --delete` replaces the web-root contents, rolling forward again is just `./deploy.sh` after checking out the desired commit.
