# Deploying Rakeez

The site is a **pure static export**. `next build` writes `out/`, and `out/` is the
whole site — there is no Node process serving it.

Target is an **nginx VPS** (`/var/www/rakeez`), confirmed 2026-08-25. The old repo
directory is named `rakeez_hostinger`, which is misleading: its `deploy.yml` already
scp'd to a VPS and restarted nginx. **`.htaccess` does nothing here — nginx ignores it.**

## One-time server setup

```bash
sudo mkdir -p /var/www/rakeez
sudo cp deploy/nginx/rakeez.conf /etc/nginx/sites-available/rakeez
sudo ln -sf /etc/nginx/sites-available/rakeez /etc/nginx/sites-enabled/rakeez
sudo nginx -t && sudo systemctl reload nginx
```

TLS via certbot; the `ssl_certificate` lines in the conf are commented out until the
cert exists, so `nginx -t` passes before you have one.

The deploy user needs passwordless sudo for exactly these: `mv`, `rm`, `chown`,
`find`, `nginx`, `systemctl reload nginx`.

## GitHub Actions

`.github/workflows/deploy.yml` builds, runs the design audit, then rsyncs and swaps.

**Secrets** — `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, `VPS_KNOWN_HOSTS`,
`NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`,
`NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

**Variables** — `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_ID`,
`NEXT_PUBLIC_LIVEKIT_TOKEN_URL`

Get `VPS_KNOWN_HOSTS` with `ssh-keyscan -H <host>` **run once, locally, and eyeballed**.
Pinning it is the point; regenerating it inside CI would trust whatever answers.

### Differences from the old workflow, and why

| Old | New | Why |
|---|---|---|
| `rm -rf /var/www/rakeez/*` then `cp` | rsync to a staging dir, then two `mv`s | The old sequence serves 404s for the length of the copy. |
| `systemctl restart nginx` | `nginx -t && systemctl reload nginx` | `restart` drops in-flight connections; `reload` does not. `-t` catches a bad config before it takes the site down. |
| host key accepted implicitly | `VPS_KNOWN_HOSTS` pinned, `StrictHostKeyChecking=yes` | Otherwise the deploy trusts any host that answers on that IP. |
| no post-deploy check | smoke test on `/`, `/en/`, `/ar/`, sitemap, robots | A green deploy that serves 404s is worse than a red one. |
| — | `concurrency: cancel-in-progress: false` | Cancelling mid-rsync would leave a half-written release directory. |

## Env vars are BUILD-time

`NEXT_PUBLIC_*` are inlined into the bundle by `next build`. There is no runtime env
under a static export, so **changing one requires a rebuild**, not a restart. If they
are absent at build time the site still works and degrades honestly: no analytics,
and the contact form falls back rather than presenting a Send button that fails.

## Rotate the EmailJS credentials

The old site hardcoded `service_gwdgjge` / `template_f4y3kaw` / `knE8Uzpq_5-EwbADs`
in committed source. Rotate all three **and** set the EmailJS domain allowlist to
`rakeezsolutions.sa` — the allowlist is the control that actually matters, because
an EmailJS public key is public by design and will always be readable in the bundle.

## Before adding a CSP

The inline theme script in `<head>` is load-bearing (it prevents a flash of the wrong
theme) and a static export cannot use per-request nonces. Use a hash:

```bash
node -e "const h=require('fs').readFileSync('out/en/index.html','utf8'); \
  const m=h.match(/<script>([\s\S]*?)<\/script>/); \
  console.log('sha256-'+require('crypto').createHash('sha256').update(m[1]).digest('base64'))"
```

Then add that hash to `script-src` alongside `'self'` and, if analytics is on,
`https://www.googletagmanager.com`. A CSP without it silently breaks theming.
