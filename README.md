# Flora & Beast — Website & Compliance Hub

Static landing page and Google Play Console compliance site for **Flora & Beast** (`com.floraandbeast.app`), an unofficial native Android nature-collector game powered by public iNaturalist data.

- **Architecture:** Zero-build pure HTML5, CSS3 (exact palette from the app's `Color.kt`), and lightweight vanilla ES6 JavaScript.
- **Operating Cost:** **$0/month forever** — no backend servers, no npm build step, no tracking scripts, no cookie banners.
- **Hosting:** **Cloudflare Workers Static Assets** (configured via `wrangler.jsonc` and `.assetsignore`).
- **Live Target URL:** `https://flora-and-beast.<your-subdomain>.workers.dev/` (or any custom domain connected in Cloudflare)
- **GitHub Repository:** `https://github.com/GeoGanias/Flora-and-Beast-Site`

> **Note:** Local reference files inside `_resources/` (or `_recources/`) are strictly ignored by `.gitignore` and must never be committed or pushed.

---

## File Structure

```text
FloraAndBeastSite/
├── .gitignore                    # Excludes _resources/, _recources/, OS & editor files
├── .assetsignore                 # Excludes non-public files from Workers Static Assets uploads
├── wrangler.jsonc                # Cloudflare Workers Static Assets configuration
├── _headers                      # Security headers & assetlinks JSON Content-Type rule
├── index.html                    # Main landing page
├── 404.html                      # Styled field-journal 404 page
├── privacy/index.html            # Google Play Privacy Policy (/privacy/)
├── terms/index.html              # Terms of Service & Legal Notices (/terms/)
├── .well-known/assetlinks.json   # Android App Links template
├── css/styles.css                # Daylight Parchment & Nocturnal Field Guide themes
├── js/main.js                    # Theme toggle, nav drawer, collector card demo, FAQ
└── assets/
    ├── favicon.svg               # Botanical/bestiary crest favicon
    └── images/                   # Drop-in folder for real app screenshots & og-card.png
```

---

## Cloudflare Workers Static Assets Deployment

1. Push your finished site to the `main` branch of `https://github.com/GeoGanias/Flora-and-Beast-Site`.
2. In the **Cloudflare Dashboard**, navigate to:
   **Workers & Pages → Create → Workers → Connect to Git**.
3. Select the **`GeoGanias/Flora-and-Beast-Site`** repository (branch `main`).
4. Cloudflare automatically detects `wrangler.jsonc` and deploys the root folder as **Cloudflare Workers Static Assets** (no `main` script, `html_handling: "auto-trailing-slash"`, `not_found_handling: "404-page"`). `.assetsignore` keeps `README.md`, `wrangler.jsonc`, `.gitignore`, `_headers`, `_recources/`, and `_resources/` out of the uploaded asset bundle.
5. **Optional CLI deploy:** From the repo root, run `npx wrangler deploy`.

All internal links and asset paths are strictly relative (`./` and `../`), so the site works seamlessly on Cloudflare Workers Static Assets (`workers.dev`), local preview servers, or any future custom domain.

> **Note on canonical URLs:** Before launch, update the placeholder canonical and Open Graph URLs inside `index.html`, `privacy/index.html`, and `terms/index.html` to match your live `workers.dev` or custom domain URL.

---

## Pre-Launch Placeholder Checklist

Replace these placeholders before submitting **Flora & Beast** to Google Play production:

- [ ] **`[YOUR_CONTACT_EMAIL]`** — Search and replace across `index.html`, `privacy/index.html`, and `terms/index.html` with your real support/privacy email.
- [ ] **`TODO_BETA_SIGNUP_URL`** — In `index.html` (`#beta` section), replace with your Google Form URL or Google Play Closed Testing opt-in link.
- [ ] **`[DEVELOPER_NAME]`** & **`[BUSINESS_OR_CONTACT_ADDRESS]`** — In `terms/index.html` (Section 6: Developer / EU Trader Information), fill in your legal details before enabling monetization / Google Play Billing.
- [ ] **`REPLACE_WITH_PLAY_APP_SIGNING_SHA256_FINGERPRINT`** — In `.well-known/assetlinks.json`, paste the SHA-256 certificate fingerprint from *Google Play Console → Setup → App integrity → App signing*.
- [ ] **Real App Screenshots** — Drop real Android screenshots into `assets/images/` (`hero-hunt-map.png` and `anthology-detail.png`) and replace the markup marked with `<!-- REPLACE WITH REAL SCREENSHOT: ... -->` comments in `index.html`.
- [ ] **Social Preview Image** — Add `assets/images/og-card.png` (`1200 × 630` PNG) for Open Graph and Twitter Card link previews.

---

## Local Preview on Windows

You can open `index.html` directly in a browser, use the VS Code **Live Server** extension, or serve the folder locally with any lightweight static HTTP server (no build step required).
