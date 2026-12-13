# r-ananthakrishnan.github.io

**Live Site:** [https://r-ananthakrishnan.github.io/](https://r-ananthakrishnan.github.io/)

A zero-framework, 1-bit monochrome personal index and engineering portfolio for **R Ananthakrishnan** — Mechanical Engineer & MEP BIM Coordinator in Dubai building Revit/Navisworks coordination workflows and C#/.NET, Python, and AI BIM automation tools.

---

## Features

- **1-Bit Themes & Seasonal FX:** `[ DARK ]` and `[ LIGHT ]` high-contrast 1-bit themes powered by CSS custom properties (`data-theme`) with zero flash on reload, theme-matched avatars (`avatar-dark.png` / `avatar-light.png`), and a toggleable seasonal pixel snow drift canvas (`[ FX: ON ]` / `[ FX: OFF ]`, respecting `prefers-reduced-motion`).
- **Interactive Timeline & Chapters Dossier:** Horizontal `2016 → NOW` career/education timeline on `ABOUT` with live `UP CLOSE` hover/tap inspection, paired with a reverse-chronological `CHAPTERS` dossier and 4-row directory index.
- **3D Natural Earth Globe & Live Visitor Telemetry (`VISITORS`):** Orthographic 1-bit bitmap globe (`3,165` precomputed Natural Earth 110m land coordinates in `land-data.js`) and live visitor dashboard backed by Cloudflare Workers + KV (`/visit`, zero cookies or stored IPs).
- **Live Spotify Playback & Curated Rotation (`HOBBIES`):** Live/last-played track status and `5 IN ROTATION` inline 1-bit Spotify preview player powered by a serverless Cloudflare Worker (`/` and `/track-id`).

---

## Architecture

### Frontend (Zero Dependencies)
- **Vanilla HTML5 & CSS Custom Properties:** Single-column mobile-first layout (`max-width: 680px`), sharp `0px`-radius borders, hard offset shadows, **Space Grotesk** typography with tabular numerals, and a no-flash persistent `[ DARK ]` / `[ LIGHT ]` theme switch with theme-matched 1-bit avatars (`avatar-dark.png` / `avatar-light.png`).
- **Declarative Content Model (`data.js`):** Centralized `PROFILE_DATA` object and reusable `ICONS` map (24×24 Pixelarticons-style inline SVGs using `fill="currentColor"` and `shape-rendering="crispEdges"`).
- **Deep-Linkable Hash Routing:** Client-side `#/<tab>` routing (`#/about`, `#/chapters`, `#/lab`, `#/hobbies`, `#/visitors`, `#/cv`) with full browser Back/Forward history support.
- **HTML5 Canvas Visuals:**
  - **3D Orthographic 1-Bit Globe (`land-data.js`):** 3,165 precomputed Natural Earth 110m `[lat, lon]` land coordinates rendered as crisp 1-bit bitmap squares with a dotted `30°` graticule, drag-to-spin interaction, and live visitor squares scaled by visit count.
  - **Seasonal Pixel FX Canvas:** Toggleable (`[ FX: ON ]` / `[ FX: OFF ]`) full-viewport 1-bit snow drift canvas respecting `prefers-reduced-motion` and persisting state in `localStorage`.

### Edge Telemetry & Music Backend
- **Cloudflare Worker (`spotify-1bit`) + Cloudflare KV (`VISITORS_KV`):**
  - `POST /visit` & `GET /visit`: Privacy-first session city aggregation powered by Cloudflare edge geolocation headers—logs once per browser session (`sessionStorage`) with **zero cookies and zero stored IP addresses**, returning aggregate counts, latest arrival, recent visits, top countries, and city coordinates.
  - `GET /` & `GET /track-id`: Live/last-played Spotify status and 22-character track ID resolution powering the inline 1-bit Spotify preview player on the `HOBBIES` tab.
  - Locked via strict CORS (`Access-Control-Allow-Origin: https://r-ananthakrishnan.github.io`) and method enforcement.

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
├── R_Ananthakrishnan_MEP_BIM_CV.pdf  # Downloadable PDF resume linked from #/cv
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
