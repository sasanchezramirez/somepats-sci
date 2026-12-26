# Gauge Life · Broadcast Studio Kit (`somepats-sci`)

Repositorio multi-temático de identidad visual, escenas animadas para **OBS Studio (`1920 × 1080`)** y generadores de assets para **YouTube** (avatar, banner y miniaturas) para los distintos proyectos del ecosistema **Gauge Life**.

---

## Estructura por temáticas → proyectos → streams

```text
somepats-sci/
├── index.html                                    # Portal maestro de temáticas
├── studio.py                                     # Servidor local HTTP + SSE (puerto 8787)
├── shared/                                       # Motores gráficos y tokens reutilizables
│   ├── params.js                                 # Parámetros URL + escalado 1920×1080 → 1440p
│   ├── tokens.css & lens.js                      # Tokens + lente hiperbólico (labs.gaugelife.me)
│   └── gauge-tokens.css & gauge-diagram.js       # Tokens + diagrama polar φ₀–φ₃ (gaugelife.me)
│
├── labs/                                         # Temática: labs.gaugelife.me
│   ├── index.html                                # Índice de volúmenes (listo para aidlc/, etc.)
│   └── viendo-operadores/                        # Proyecto · VOL. 01 · Viendo Operadores
│       ├── index.html                            # Hub y configurador OBS
│       ├── scenes/                               # Escenas OBS base (starting-soon, live-overlay, intermission, ending)
│       ├── assets/youtube-kit.html               # Generador PNG del libro
│       ├── exports/                              # SVGs vectoriales
│       └── streams/                              # Assets específicos por stream
│           └── stream-01/                        # Recursos y decks del Stream 01
│
└── implications/                                 # Temática: gaugelife.me/implicaciones (φ₁)
    ├── index.html                                # Hub general φ₁ + configurador de escenas base
    ├── scenes/                                   # Escenas OBS compartidas de φ₁
    ├── assets/youtube-kit.html                   # Generador PNG del canal φ₁
    ├── exports/                                  # SVGs vectoriales φ₁
    └── poop-manager/                             # Proyecto · Poop Manager (Chaplin)
        ├── index.html                            # Hub dedicado del proyecto + URLs listas para OBS
        ├── assets/                               # Assets propios del proyecto
        └── streams/                              # Assets específicos por cada stream
            └── stream-01/
                ├── deck.html                     # Diapositivas transparentes (1 · 1.1 · 1.2 · 1.3)
                ├── remote.html                   # Activador manual + teleprompter (SSE)
                └── session.md                    # Checklist y URLs del Stream 01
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

Todas las escenas funcionan directamente como **Browser Source (`2560 × 1440` o `1920 × 1080`)** en OBS Studio. Inicia el servidor incluido (cero dependencias, puerto `8787` para no chocar con el `4321` de Astro):

```bash
python3 studio.py
```

- **Portal de temáticas:** `http://127.0.0.1:8787/`
- **Viendo Operadores (Hub):** `http://127.0.0.1:8787/labs/viendo-operadores/`
- **Gauge Implications (Hub):** `http://127.0.0.1:8787/implications/`
- **Poop Manager (Hub proyecto):** `http://127.0.0.1:8787/implications/poop-manager/`
- **Poop Manager · Stream 01 (Deck OBS):** `http://127.0.0.1:8787/implications/poop-manager/streams/stream-01/deck.html`
- **Poop Manager · Stream 01 (Activador):** `http://127.0.0.1:8787/implications/poop-manager/streams/stream-01/remote.html`

### Ejemplos de URLs parametrizables en OBS

- **Labs · Viendo Operadores (Starting Soon):**
  `http://localhost:8787/labs/viendo-operadores/scenes/starting-soon.html?chapter=Cap%C3%ADtulo%2001%20%C2%B7%20Operar%20n%C3%BAmeros&sym=%E2%84%9D&ep=STREAM%20%2301&mins=5`
- **Implications · Proyectos personales (Starting Soon):**
  `http://localhost:8787/implications/scenes/starting-soon.html?project=2.5%20Vision&meta=2024%E2%80%932025%20%C2%B7%20F%C3%ADsica%20Atmosf%C3%A9rica&status=Investigaci%C3%B3n%20%C2%B7%20POC&tags=Python,%C3%93ptica%20Atmosf%C3%A9rica,Docker&mins=5`
- **Implications · Overlay transparente (sin webcam):**
  `http://localhost:8787/implications/scenes/live-overlay.html?project=Poop%20Manager&task=Firmware%20ESP32%20y%20sensor%20ultrasonido&tags=ESP32,FastAPI,PostgreSQL&cam=off`

> **Modos de color:** Todas las escenas aceptan `?mode=dark` / `?mode=grafito` (defecto) y `?mode=light` / `?mode=papel`.
