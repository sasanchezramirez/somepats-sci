# Presentation Decks & Motion-Graphics Art Direction

Follow these exact principles established with Santiago whenever creating or
editing interactive stream slide decks (`<theme>/<project>/streams/stream-XX/deck.html`
+ `remote.html`):

## 1. Content & Storytelling Discipline
- **Do NOT create filler intro/anecdote/outro slides** unless Santiago
  specifically asks for them. He speaks naturally full-screen to camera for
  openings, anecdotes, and closings, and triggers slides ONLY when visual
  structure or diagrams add real clarity.
- **Storytelling + Actual Code:** Frame the narrative arc using his essays/books
  (`gaugelife.me/escritos/...` or `labs.gaugelife.me`), **but** always verify
  and depict the **actual technical architecture implemented in the current code
  repository** (never stale v1 architecture from an older blog post).
- **Hierarchical Numbering:** Structure decks cleanly as **`1`**, **`1.1`**,
  **`1.2`**, **`1.3`** (and sub-steps **`1.3.1`**–**`1.3.5`**) with a subtle
  bottom breadcrumb strip so viewers always know where they are.
- **No Spoilers on Strategy/Overview Slides:** When introducing an abstract
  strategy (e.g., `1 · La Estrategia`), show **only the high-level titles**
  (`1.1 Detectar`, `1.2 Identificar`, `1.3 Contar`) without leaking hardware or
  cloud solutions prematurely.

## 2. Anti-"AI Slop" Visual Craft
- **Zero cartoon clipart or generic vector silhouettes** (never draw cute cats,
  generic robot icons, or glowing neon gaming cards).
- **Swiss-Editorial / Physics-Blueprint Aesthetic:** Represent physical and
  computational systems with calibrated drafting rulers, tick marks, architectural
  hairlines, translucent geometric planes, clean typography, and crisp data
  readouts—matching the calm intellectual restraint of `gaugelife.me` and
  `labs.gaugelife.me`.
- **Slow, Serene Motion:** Keep continuous physical animations (like acoustic
  wavefronts or hyperbolic rays) **deliberate and slow** (~3–4 s cycles) so they
  reinforce calm narration instead of distracting the viewer.

## 3. 100% Manual Presenter Control (No Auto-Cycling Timers!)
- **NEVER use `setInterval` to auto-cycle logical states, FSM transitions, or
  architecture pipeline steps.** Moving states on a fixed timer creates confusion
  while Santiago is explaining a specific step.
- **Expose every state and step as a manual switch** in the paired
  `*-remote.html` activator synced over `studio.py` SSE (`/api/deck/state`):
  - **`Espacio` / `H`:** Toggle Diapositiva visible ↔ Solo Cámara (100% transparent).
  - **`←` / `→`:** Previous / Next slide.
  - **`1`–`N`:** Direct jump to slide; **`0` / `Esc`:** Return to Solo Cámara.
  - **`Q` `W` `E` `R` `T`:** Contextual manual switches for the active slide's
    internal states (e.g., empty vs. obstructed sensor, FSM states, or pipeline
    stages `1.3.1`–`1.3.5`).
- **Private Speaker Notes:** Include concise bullet prompts inside the remote
  console (strictly outside the OBS Browser Source) plus a live 16:9 preview
  iframe and scrim opacity slider (`45%–92%`).
