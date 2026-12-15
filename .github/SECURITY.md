# Security (Island Pixel Studios)

This site follows the IPS secure-build practices (saved skill "ips-secure-build").
Any Claude session working in this repo: load that skill before writing code.
Never describe this site as "hack-proof"; say it "follows security best practices."

An automatic check (.github/workflows/ips-security-check.yml) runs on every push.
It covers secrets, security headers (live sites), noindex (demos), new-tab links,
outside scripts and innerHTML. It does NOT cover server-side form checks: run the
step 7 hand test before handover.

This file may be public: never write passwords, account details or known open weaknesses here.

Site type: see .ips-security.json ("live" = Cloudflare Pages, "demo" = spec demo / preview)

## Status for this site
| Area | Status (done / N/A / left for Jason) | Notes |
|---|---|---|
| 1. Secrets kept out of repo |  |  |
| 2. HTTPS + _headers (live only) |  |  |
| 3. Forms: honeypot, server checks, formula protection, rate limit |  |  |
| 4. Drive/Sheets sharing, minimal data |  |  |
| 5. 2FA, registrar lock, SPF/DKIM/DMARC | Tracked privately (not in this repo) |  |
| 6. Dependencies (none preferred) |  |  |
| 7. Handover tests done |  |  |
