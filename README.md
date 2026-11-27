# AdonaiOS sites

Shared static site for the AdonaiOS v3 triad:

- **adonaios.com** — the hub: AdonaiOS v3.0 Sovereign Operating Environment (one kernel, three nodes, six systems, one governed event spine)
- **adonaios.studio** — the building surface: CONSOLE and FORGE
- **adonaios.services** — the integration surface: RELAY, Setmetra-1408, and governing systems

All three share one design system (header, footer, stylesheet) and one repository. Visual identity follows the AdonaiOS v3 design tokens (void obsidian, sovereign gold, Space Grotesk, JetBrains Mono, Cormorant Garamond wordmark). Copy is taken from the v3 source material. There are no invented clients, prices, testimonials, or contact details.

## Structure

This is **one repository, one Netlify site, three pages**. Paths on the preview site are:

| Site | Path on the preview |
| --- | --- |
| .com (hub) | `/` |
| .studio | `/studio/` |
| .services | `/services/` |

Shared assets live in `assets/` (`styles.css`, `nav.js`, `favicon.svg`). Navigation uses those paths on the preview, and switches to the three apex domains once a visitor is on `adonaios.com`, `adonaios.studio`, or `adonaios.services`.

Host-based rewrites in `netlify.toml` are already in place so that, after the custom domains are attached to this same Netlify site:

- `adonaios.com` serves the hub at `/`
- `adonaios.studio` serves `/studio/` at the domain root
- `adonaios.services` serves `/services/` at the domain root

Do not point DNS at Netlify until that attachment step is deliberately approved.

## Local preview

Any static server from the repo root works, for example:

```bash
python3 -m http.server 8080
```

Then open `/`, `/studio/`, and `/services/`.

## Attaching the custom domains later

Do this in the Netlify UI for this site (Domain management), then at the registrar / DNS host (currently Squarespace, unless the DNS is moved). **Do not change DNS until the domains have been added in Netlify.**

All three names are apex domains (`.com`, `.studio`, and `.services` are the TLDs).

For each domain (`adonaios.com`, `adonaios.studio`, `adonaios.services`):

1. In Netlify, add the domain to this site.
2. At the DNS provider, set one of the following for the apex (`@`):
   - **Recommended, if the provider supports it:** `ALIAS`, `ANAME`, or flattened `CNAME` → `apex-loadbalancer.netlify.com`
   - **Fallback:** `A` → `75.2.60.5` (and remove any other A / AAAA records on the apex)
3. Optional `www` for each domain: `CNAME` `www` → `<this-site>.netlify.app` (use the site’s actual Netlify subdomain, also shown in Domain management). Add `www.adonaios.com` (and the others, if wanted) in Netlify as well.
4. Wait for DNS to verify, then let Netlify provision HTTPS.

Confirm the exact values on the site’s Domain management page before publishing records — Netlify shows tailored instructions once a domain is added. After the domains resolve here, the existing rewrites and the production branch of `assets/nav.js` will route each apex to the right page and link the triad together.
