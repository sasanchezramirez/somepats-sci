# Gauge Life Brand Systems Reference

The repository serves **two distinct visual universes** that must never be
blended accidentally. Every new scene, slide deck, overlay, or YouTube asset
must belong explicitly to one universe (or a new inspected sub-brand).

---

## Universe A — `labs/` (`labs.gaugelife.me`)

Interactive technical books & Canvas simulators (*"narrativa serena"*).
Active sub-theme: **`labs/viendo-operadores/`** (`VOL. 01 · Viendo Operadores`).
Planned slot: `labs/aidlc/` (`VOL. 02 · Guía Práctica de AI-DLC`).

- **Aesthetic:** Clean modern interactive textbook, translucent *liquid-glass*
  surfaces (`backdrop-filter: blur(22px) saturate(180%)`), rounded cards
  (`--r-xl: 24px`, `--r-lg: 18px`), pill buttons (`--r-pill: 999px`), subtle
  specular borders, spring easing `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Dark Mode (Default for streams — `data-mode="dark"`):**
  - Background (`--bg`): `#121315` | Deep: `#0c0d0f`
  - Surfaces: `--plot-bg: #17191d`, `--surface-tint: #1b1d21`, `--surface: #22252b`
  - Primary Ink (`--text`): `#f2f1ec` | Body: `#cfd1d6` | Muted: `#8e929c`
  - Primary Accent / Output / LIVE (`--output`): `#ec6b82` (luminous rose-crimson)
  - Auxiliary / OK (`--aux`, `--ok`): `#6ac2a3` (soft mint green)
- **Light Mode (`?mode=light`):**
  - Background: `#f7f6f2` | Surface: `#ffffff` | Ink: `#18191c`
  - Accent (`--output`): `#b52945` | Aux (`--aux`): `#2b7059`
- **Typography:**
  - Display: `"Plus Jakarta Sans"` (weights 600–800, tight tracking `-0.03em`)
  - Body: `"Inter"`
  - Mono / Timers / Volume labels: `"JetBrains Mono"` (`tabular-nums`)
  - Math / Chapter badges (`0/1`, `ℝ`, `D`, `∇`, `Ĥ`, `|ψ⟩`): `"Newsreader"` italic
- **Signature Motifs:**
  - **Pulsing crimson dot (`•`)** — mirrors `• labs.gaugelife.me` and doubles as `EN VIVO`.
  - **Hyperbolic Optical Lens** (`shared/lens.js`) — circular glass medallion
    with dashed Poincaré disk boundary, faint orthogonal arcs, and sweeping
    crimson geodesic rays converging on the active node (`ℝ`, `D`, `∇`, `Ĥ`).

---

## Universe B — `implications/` (`gaugelife.me/implicaciones/`)

Personal engineering, hardware, and experimental projects by Santiago Sánchez
Ramírez (*Medellín, Colombia*). Frame **`φ₁ · Implicaciones · θ = 60° · ingeniería y sistemas`**.
Tagline: *"Aprender haciendo: software, hardware y experimentos. Mi voluntad creadora."*

- **Aesthetic:** Warm archival scientific notebook & architectural blueprint.
  Flat matte surfaces, **razor-sharp `1px` structural borders**, **`0px–2px`
  corners** (NO rounded pills, NO glassmorphism), `3px` brass left accent bars,
  subtle SVG fractal paper grain (`.surface-grain`), and two-tone serif headings
  (bold primary ink + regular muted serif subtitle).
- **Grafito Mode (Default for streams — `data-palette="graphite"` / `?mode=dark`):**
  - Background (`--gl-bg`): `#161513` | Deep: `#100f0d`
  - Surface (`--gl-surface`): `#1f1d1a`
  - Primary Ink (`--gl-ink`): `#eae4d9` (warm parchment) | Soft: `#d3ccc0` | Muted: `#9a9285`
  - Borders: `--gl-border: #33302b` | Hairline: `--gl-hairline: #25231f`
  - Primary Accent (`--gl-accent`): `#c99e67` (warm brass / ochre gold)
  - Live indicator (`--gl-live`): `#d46a55` | OK (`--gl-ok`): `#7fa88b`
- **Papel Mode (`data-palette="papel"` / `?mode=papel` or `?mode=light`):**
  - Background: `#f6f3ec` | Surface: `#efece3` | Ink: `#1b1a18` | Muted: `#625d55`
  - Borders: `#d7d1c4` / `#e6e1d5` | Primary Accent: `#8c4f2b` (terracotta)
- **Typography:**
  - Editorial Headings: `"Iowan Old Style", "Newsreader", "Palatino Linotype", Georgia, serif`
  - Metadata / Frame bar / Stack chips: `"JetBrains Mono"` (`tabular-nums`)
  - Body UI: `-apple-system, BlinkMacSystemFont, "Inter", sans-serif`
- **Signature Motifs:**
  - **Reference-Frame Header Bar:** `MARCO: φ₀ Invariante · φ₁ Implicaciones (active brass underline) · φ₂ Expresiones · φ₃ Fundamentos` + `θ = 60° · ingeniería y sistemas`.
  - **Gauge Polar Diagram** (`shared/gauge-diagram.js`): dashed outer ring,
    solid inner ring, hairline axes, italic serif `ser` below origin dot, active
    brass radial vector to `φ₁` (`60°`) with dashed orthogonal projections to
    both axes.
  - **Current Projects on `gaugelife.me/implicaciones/`:**
    1. `Time Calculator` (`2025 · Relatividad · Fullstack`)
    2. `2.5 Vision` (`2024–2025 · Física Atmosférica · Visión`)
    3. `Poop Manager` (`2023–2024 · IoT · Serverless` — actual repo: `sasanchezramirez/chaplin-poop-manager-serverless`)
    4. `Cash Flow` (`2023–2024 · Finanzas · OCR`)
    5. `Jineteapp` (`2024 · Backend Java · Fullstack`)

---

## YouTube Asset Dimensions & Safe Zones

- **Avatar:** `800 × 800 px` (center motif cleanly inside circular crop; keep legible down to `36 × 36 px`).
- **Channel Banner:** `2560 × 1440 px`. All critical text and diagrams MUST sit
  inside the universal safe zone **`1546 × 423 px`** (`x: 507..2053`, `y: 508..931`).
- **Thumbnails:** `1280 × 720 px`. Large high-contrast headline readable at mobile
  scale; keep the **bottom-right corner** free of critical text so YouTube's
  duration timestamp never overlaps it.
