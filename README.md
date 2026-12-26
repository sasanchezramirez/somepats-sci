# Gauge Life · Broadcast Studio Kit (`somepats-sci`)

Repositorio multi-temático de identidad visual, escenas animadas para **OBS Studio (`1920 × 1080`)** y generadores de assets para **YouTube** (avatar, banner y miniaturas) para los distintos proyectos del ecosistema **Gauge Life**.

---

## Estructura por temáticas

```text
somepats-sci/
├── index.html                        # Portal maestro de temáticas
├── shared/                           # Motores gráficos y tokens reutilizables
│   ├── params.js                     # Parámetros URL + escalado 1920×1080
│   ├── tokens.css                    # Tokens de labs.gaugelife.me (Oscuro/Claro)
│   ├── lens.js                       # Lente óptico hiperbólico (Canvas 2D)
│   ├── gauge-tokens.css              # Tokens de gaugelife.me (Grafito/Papel)
│   └── gauge-diagram.js              # Diagrama polar de marcos φ₀–φ₃ (Canvas 2D)
│
├── labs/                             # Temática: labs.gaugelife.me (libros y simuladores)
│   ├── index.html                    # Índice de volúmenes (listo para futuros libros, ej. aidlc/)
│   └── viendo-operadores/            # VOL. 01 · Viendo Operadores
│       ├── index.html                # Hub y configurador OBS
│       ├── scenes/                   # starting-soon, live-overlay, intermission, ending
│       ├── assets/youtube-kit.html   # Generador PNG (Avatar, Banner, Miniaturas)
│       └── exports/                  # SVGs vectoriales
│
└── implications/                     # Temática: gaugelife.me/implicaciones (φ₁ · proyectos personales)
    ├── index.html                    # Hub con presets (Time Calculator, 2.5 Vision, Poop Manager, Cash Flow, Jineteapp)
    ├── scenes/                       # starting-soon, live-overlay, intermission, ending
    ├── decks/                        # Presentaciones transparentes en motion graphics + activador remoto
    │   ├── poop-manager-intro.html   # Diapositivas animadas transparentes (7 beats de la crónica)
    │   └── poop-manager-remote.html  # Control remoto + teleprompter sincronizado vía studio.py
    ├── assets/youtube-kit.html       # Generador PNG (Avatar, Banner, Miniaturas)
    └── exports/                      # SVGs vectoriales
```

---

## Comparativa visual entre temáticas

| Elemento | `labs/viendo-operadores` (`labs.gaugelife.me`) | `implications` (`gaugelife.me/implicaciones`) |
|---|---|---|
| **Estética** | Libro interactivo moderno · *liquid-glass* · cápsulas redondeadas | Cuaderno técnico-arquitectónico · plano · bordes rectos `1px` + grano |
| **Fondo oscuro** | Carbón `#121315` | Grafito cálido `#161513` |
| **Acento primario** | Rosa-carmesí `#ec6b82` (Claro: `#b52945`) | Latón/Ocre `#C99E67` (Papel: `#8C4F2B`) |
| **Tipografía** | `Plus Jakarta Sans` + `Inter` + `JetBrains Mono` + `Newsreader` | `Iowan Old Style` / `Newsreader` (serif) + `JetBrains Mono` + sans |
| **Motivo central** | Lente óptico hiperbólico (geodésicas sobre `ℝ`, `D`, `∇`, `Ĥ`) | Diagrama polar de marcos `φ₀`–`φ₃` apuntando a `φ₁` (`θ = 60°`) con `ser` |

---

## Uso rápido en OBS Studio

Todas las escenas funcionan directamente como **Browser Source (`1920 × 1080` o `2560 × 1440`)** en OBS Studio. Para habilitar también la sincronización en tiempo real de los decks de diapositivas con el activador remoto, inicia el servidor incluido (cero dependencias, puerto `8787` para no chocar con el `4321` de Astro):

```bash
python3 studio.py
```

- **Portal de temáticas:** `http://127.0.0.1:8787/`
- **Viendo Operadores (Hub):** `http://127.0.0.1:8787/labs/viendo-operadores/`
- **Gauge Implications (Hub):** `http://127.0.0.1:8787/implications/`
- **Deck Poop Manager (OBS):** `http://127.0.0.1:8787/implications/decks/poop-manager-intro.html`
- **Activador + Teleprompter:** `http://127.0.0.1:8787/implications/decks/poop-manager-remote.html`

### Ejemplos de URLs parametrizables en OBS

- **Labs · Viendo Operadores (Starting Soon):**
  `http://localhost:8787/labs/viendo-operadores/scenes/starting-soon.html?chapter=Cap%C3%ADtulo%2001%20%C2%B7%20Operar%20n%C3%BAmeros&sym=%E2%84%9D&ep=STREAM%20%2301&mins=5`
- **Implications · Proyectos personales (Starting Soon):**
  `http://localhost:8787/implications/scenes/starting-soon.html?project=2.5%20Vision&meta=2024%E2%80%932025%20%C2%B7%20F%C3%ADsica%20Atmosf%C3%A9rica&status=Investigaci%C3%B3n%20%C2%B7%20POC&tags=Python,%C3%93ptica%20Atmosf%C3%A9rica,Docker&mins=5`
- **Implications · Overlay transparente (sin webcam):**
  `http://localhost:8787/implications/scenes/live-overlay.html?project=Poop%20Manager&task=Firmware%20ESP32%20y%20sensor%20ultrasonido&tags=ESP32,FastAPI,PostgreSQL&cam=off`

> **Modos de color:** Todas las escenas aceptan `?mode=dark` / `?mode=grafito` (defecto) y `?mode=light` / `?mode=papel`.
