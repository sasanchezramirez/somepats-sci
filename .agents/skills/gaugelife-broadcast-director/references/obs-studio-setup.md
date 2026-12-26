# Santiago's Technical OBS Studio & YouTube Setup Reference

Always tailor OBS instructions, pixel coordinates, and commands to this exact
hardware/software environment:

## Host, Video & Encoding
- **OS:** macOS (Apple Silicon)
- **OBS Version:** OBS Studio `33.x` (note UI terminology changes vs older OBS:
  in *Edit Transform*, "Bounding Box Type" is now **`Bounds`** with options
  `Automatic`, `Stretch`, `Fit`, **`Cover`**, `Fill Width`, `Fill Height`,
  `Maximum size only`, plus checkbox **`Crop Bounds`**).
- **Canvas & Output Resolution:** **`2560 × 1440` (1440p)** at **`30 FPS`**
  (chosen intentionally so YouTube serves VP9 and IDE code stays sharp).
  - Our HTML scenes are authored at logical `1920 × 1080` and scale seamlessly
    to `2560 × 1440` via `ViendoOps.fitStage()`, so in OBS Browser Source
    properties use **Width: `2560`**, **Height: `1440`** (or press `⌘ + F`).
- **Encoder & Bitrate:** `Apple VT H264 Hardware Encoder`, `9000–10000 kbps`
  (~`3%` CPU, `0%` dropped frames).
- **Simultaneous Local Recording:** Format **`Hybrid MP4 (.mp4)`** or **`MKV`**
  with **`Use stream encoder`** (~0% extra CPU, ~4.5 GB/hour).
- **Scene Transition:** `Fade`, `300–350 ms`.

## Camera, Screen & Audio Sources
- **Camera (`s24 ultra camera`):** Samsung S24 Ultra fed into OBS as a
  **Browser Source** (landscape `16:9`).
  - **Exact 1440p coordinates for `live-overlay.html?cam=br`** (matches the
    `400 × 225` cutout at `28px` right / `24px` bottom on `1080p`, scaled ×`4/3`):
    - **Position X:** `1989`
    - **Position Y:** `1108`
    - **Bounds:** `Cover`
    - **Bounds Width:** `533` · **Bounds Height:** `300`
    - **Crop Bounds:** checked
  - **Layer order in Live Coding scene (top → bottom):**
    1. `Overlay` (transparent Browser Source `live-overlay.html`)
    2. `s24 ultra camera`
    3. `Pantalla` (`macOS Screen Capture`, audio muted in mixer)
    4. `Audio Input Capture` (mic)
- **Microphone (`USB Audio Device`):**
  - **Filters:** `Noise Suppression (RNNoise)` → `Compressor` (optional `Noise Gate`).
  - **Sync Offset:** Positive offset (`~150–300 ms`) in *Advanced Audio Properties*
    to align the fast USB mic with the S24 Ultra browser video latency.
  - Keep mic **out** of `Starting Soon` and `Pause` scenes for privacy.
- **macOS Tip:** `⌘ + ⌥ + D` hides the Dock before going live so it doesn't
  overlap the bottom-left overlay bar.

## Local Server (`studio.py`) & OBS Browser Caching
- **Command:** `cd /Users/santiago/Workspace/somepats-sci && python3 studio.py`
- **Port:** **`8787`** (`http://127.0.0.1:8787/`). Never use `4321` (Astro).
  Use `--host 0.0.0.0` only when controlling a remote from a phone on local Wi-Fi.
- **Port cleanup one-liner** if an old server lingers on `8787`:
  `lsof -ti :8787 | xargs kill -9 2>/dev/null; cd /Users/santiago/Workspace/somepats-sci && python3 studio.py`
- **OBS Cache Rule:** Whenever an HTML/CSS/JS scene is edited while OBS is open,
  tell Santiago to double-click the Browser Source → **`Refresh cache of current page`**.
- **Camera Blur Constraint:** OBS Browser Sources cannot blur separate OBS
  sources behind them via CSS `backdrop-filter`. For full-camera slide decks:
  - Always provide an animated translucent smoked scrim inside the HTML deck.
  - For true optical blur on the camera source in OBS, recommend either the
    zero-plugin native filter **`Scaling/Aspect Ratio`** (`160x90`, *Bicubic*)
    on a duplicated blurred scene or the free **`OBS Composite Blur`** plugin.
- **YouTube Live Quirk (OBS OAuth):** Clicking `Start Streaming` opens *Manage
  Broadcast* on the "Create New" tab by default; to use a stream scheduled in
  YouTube Studio, switch to **`Select Existing Broadcast`**. If *Auto-start* is
  off, OBS shows a blue **`Go Live`** button next to `Stop Streaming`.
