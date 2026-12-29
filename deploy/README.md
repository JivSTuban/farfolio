# Hosting on the NUC

jivtuban.com -> Cloudflare (https) -> tunnel `jiv-portfolio` -> `site` container on the NUC. No port is open at home.

- Checkout `~/startdownhq/portfolio`, settings `~/.config/portfolio` (`site.env`: `DOMAIN`, `SMTP_*`, `CONTACT_FROM`, `CONTACT_TO`; `tunnel/`: tunnel config and key). Neither is in git.
- `portfolio-update.timer` runs `deploy/update.sh` every 5 minutes: a merge to `main` is live by itself.
- Logs: `docker logs portfolio-site-1`, `journalctl --user -u portfolio-update`.
- Back to Vercel (kept running): in Cloudflare DNS set `jivtuban.com` to A 216.198.79.1 and `www` to CNAME cname.vercel-dns.com, both "DNS only".
