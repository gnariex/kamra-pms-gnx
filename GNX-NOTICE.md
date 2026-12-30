# GnX PMS

GnX PMS is a modified version of [Kamra PMS](https://github.com/Kamra-PMS/kamra-pms),
made by Gnariex. Kamra PMS is licensed under the Apache License 2.0 (see
`license.txt`, kept unchanged). "Kamra" and the Kamra mark are trademarks of
the Kamra project (see `TRADEMARK.md`); GnX PMS is not made, certified or
supported by the Kamra project.

## What Gnariex changed

Display branding only. Code, module, role and DocType names stay `kamra` /
"Kamra ..." so data and upgrades keep working.

| File | Change |
| --- | --- |
| `frontend/src/lib/brand.ts` | New: product name "GnX PMS" and the on-screen rename |
| `frontend/src/lib/i18n.ts` | Translated text passes through the rename |
| `frontend/src/AppShell.tsx` | Sidebar wordmark, version label and browser-tab title |
| `frontend/src/screens/Login.tsx`, `UpdatePassword.tsx` | Wordmark, logo alt text, version line "based on Kamra PMS" |
| `frontend/index.html`, `frontend/public/manifest.webmanifest` | Page title, app name |
| `frontend/public/kamra-mark.svg`, `kamra/public/kamra-mark.svg`, `*.png` icons and logos | GnX mark replaces the Kamra mark |
| `kamra/hooks.py` | App title in Frappe Desk |
| `frontend/scripts/brand-check.mjs`, `frontend/scripts/i18n-check.mjs`, `frontend/package.json` | Self-check for the rename (`npm run brand:check`) |
| `kamra/public/frontend/` | Rebuilt from the changed source |

Kept as "Kamra" on purpose: services run by the Kamra project (Kamra
Connect, Kamra Cloud, Kamra Verify, Kamra Enterprise, Kamra support) and
protocol names such as `X-Kamra-Signature`.
