# r-ananthakrishnan.github.io

**Live Site:** [https://r-ananthakrishnan.github.io/](https://r-ananthakrishnan.github.io/)

A zero-framework, 1-bit monochrome personal index and engineering portfolio for **R Ananthakrishnan** — Mechanical Engineer & MEP BIM Coordinator in Dubai building Revit/Navisworks coordination workflows and C#/.NET, Python, and AI BIM automation tools.

---

## Features (6-Tab Portfolio)

- **`ABOUT` (`#/about`):** Hero bio with theme-matched 1-bit portraits, `NOW //` status card with live Dubai weather (`Open-Meteo`, 4s timeout fallback), `LINKS & DOSSIER`, interactive horizontal `2016 → NOW` timeline with live `UP CLOSE` hover/tap inspection, and a 5-row directory index (`CHAPTERS`, `LAB`, `HOBBIES`, `VISITORS`, `CV`).
- **`CHAPTERS` (`#/chapters`):** Reverse-chronological career & education dossier (`2025–NOW` down to `2016–2020`) with inverted year badges and `■` project highlights.
- **`LAB` (`#/lab`):** Interactive clickable cards (`01 // REVIT MCP`, `02 // REVIT CLAUDE SKILLS`, `03 // REVIT & NAVISWORKS PLUGINS`) that expand into clean `>` bullet drawers via click or `Enter`/`Space`.
- **`HOBBIES` (`#/hobbies`):** 6 monochrome hobby headings paired with live/last-played Spotify status and a `5 IN ROTATION` inline 1-bit Spotify preview player powered by a serverless Cloudflare Worker (`/` and `/track-id`).
- **`VISITORS` (`#/visitors`):** 3D orthographic Natural Earth bitmap globe (`3,165` precomputed land coordinates in `land-data.js`) and live visitor telemetry dashboard (`TOTAL VISITS`, `TODAY`, `COUNTRIES`, `CITIES`, `LATEST VISIT`, `RECENT VISITS`, `TOP COUNTRIES`) with 5s timeout fallback.
- **`CV` (`#/cv`):** Streamlined single-screen 1-bit executive snapshot (summary, core stack badges, 3-line career & education snapshot) with direct routes to LinkedIn and email (no hosted PDF).
- **1-Bit Themes, Live Dubai Weather FX & Shortcuts:** `[ DARK ]` and `[ LIGHT ]` high-contrast themes via CSS custom properties (`data-theme`) with zero flash on reload, toggleable live Dubai weather pixel canvas (`[ FX: ON ]` / `[ FX: OFF ]`, adapting to Open-Meteo `weather_code` & `is_day` across sun-glint, starfield, clouds, haze, rain, and storm, respecting `prefers-reduced-motion`), and single-key `1`–`5` tab navigation.

---

## Architecture

### Frontend (Zero Dependencies)
- **Vanilla HTML5 & CSS Custom Properties:** Single-column mobile-first layout (`max-width: 680px`), sharp `0px`-radius borders, hard offset shadows, **Space Grotesk** typography with tabular numerals, and a no-flash persistent `[ DARK ]` / `[ LIGHT ]` theme switch with theme-matched 1-bit avatars (`avatar-dark.png` / `avatar-light.png`).
- **Declarative Content Model (`data.js`):** Centralized `PROFILE_DATA` object and reusable `ICONS` map (24×24 Pixelarticons-style inline SVGs using `fill="currentColor"` and `shape-rendering="crispEdges"`).
- **Deep-Linkable Hash Routing:** Client-side `#/<tab>` routing (`#/about`, `#/chapters`, `#/lab`, `#/hobbies`, `#/visitors`, `#/cv`) with full browser Back/Forward history support.
- **HTML5 Canvas Visuals:**
  - **3D Orthographic 1-Bit Globe (`land-data.js`):** 3,165 precomputed Natural Earth 110m `[lat, lon]` land coordinates rendered as crisp 1-bit bitmap squares with a dotted `30°` graticule, drag-to-spin interaction, and live visitor squares scaled by visit count.
  - **Live Dubai Weather Pixel FX Canvas:** Toggleable (`[ FX: ON ]` / `[ FX: OFF ]`) full-viewport 1-bit weather renderer driven by Open-Meteo (`temperature_2m`, `weather_code`, `is_day`) with offline ambient drift fallback and `prefers-reduced-motion` support.

### Edge Telemetry & Music Backend
- **Cloudflare Worker (`spotify-1bit`) + Cloudflare KV (`VISITORS_KV`):**
  - `GET /visit` & `POST /visit`: Privacy-preserving visitor aggregation powered by Cloudflare edge geolocation headers—`GET /visit` populates the globe immediately, while `POST /visit` is gated on real human presence (visible tab + `2500ms` dwell + user interaction, once per session) with salted daily SHA-256 deduplication and **zero cookies or stored raw IP addresses**.
  - `GET /` & `GET /track-id`: Live/last-played Spotify status and 22-character track ID resolution powering the inline 1-bit Spotify preview player on the `HOBBIES` tab.
  - Locked via strict CORS (`Access-Control-Allow-Origin: https://r-ananthakrishnan.github.io`) and method enforcement.

### Security & Privacy
- **Strict Zero-`'unsafe-inline'` CSP:** Enforced in `index.html` and `404.html` (`default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; object-src 'none'; base-uri 'self'; form-action 'none';`) with all scripts externalized (`theme-init.js`, `app.js`) and `<meta name="referrer" content="strict-origin-when-cross-origin">`.
- **DOM & URL Hardening:** All dynamic/API text is escaped via `escapeHtml()` or `.textContent`, external links enforce `https:` / `mailto:` allowlists with `rel="noopener noreferrer"`, and Spotify embed IDs strictly match `/^[a-zA-Z0-9]{22}$/`.
- **Zero Hosted PII:** No hosted CV PDF, phone numbers, or street addresses—`#/cv` presents a concise executive summary linking directly to LinkedIn and public email.

---

## Repository Structure

```text
r-ananthakrishnan.github.io/
├── index.html                        # SPA views, strict CSP & semantic markup
├── app.js                            # Hash router, inline Spotify player, 3D globe & FX canvas
├── theme-init.js                     # No-flash dark/light theme initializer
├── style.css                         # 1-bit dark/light design tokens & responsive layout
├── data.js                           # Profile data, chapters, lab modules, hobbies & inline SVG icons
├── land-data.js                      # Precomputed Natural Earth 110m land bitmap coordinates (3,165 pts)
├── avatar-dark.png                   # 1-bit portrait for dark theme
├── avatar-light.png                  # 1-bit portrait for light theme
├── og-preview.png                    # 1200×630 1-bit Open Graph social preview card
├── 404.html                          # Custom 1-bit 404 fallback page
└── README.md                         # Project dossier
```

---

## Local Preview

Because the site is pure static HTML, CSS, and JS, any local static file server works:

```bash
# Using Python
python -m http.server 8080

# Or using Node
npx serve .
```

Then open `http://localhost:8080/` (or jump directly to `http://localhost:8080/#/chapters`, `http://localhost:8080/#/visitors`, etc.).

---

## Credits & Copyright

- **Design Inspiration:** [xinrui-z.github.io](https://xinrui-z.github.io/) for the 1-bit personal index aesthetic
- **Coastline Data:** [Natural Earth](https://www.naturalearthdata.com/) via [world-atlas](https://github.com/topojson/world-atlas) (`land-110m.json`)
- **Icons:** 1-bit pixel style inspired by [Pixelarticons](https://pixelarticons.com/)
- **Typography:** [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) via Google Fonts

&copy; 2026 R Ananthakrishnan — All rights reserved.
