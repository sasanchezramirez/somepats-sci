# Viendo Operadores · Kit Visual & Escenas OBS

Identidad visual para el canal de YouTube y los streams en vivo de construcción de **«Viendo Operadores»** (`labs.gaugelife.me/viendo-operadores`).

Diseñado con el lenguaje editorial-científico exacto del libro: **modo oscuro carbón** (`#121315`), **acento rosa-carmesí** (`#ec6b82`), **verde auxiliar** (`#6ac2a3`), superficies *liquid-glass*, tipografía `Plus Jakarta Sans` + `Inter` + `JetBrains Mono` + `Newsreader`, y el **lente óptico hiperbólico** animado en Canvas 2D.

---

## Estructura del proyecto

- **`index.html`** — Hub interactivo del Brand Kit y configurador de escenas OBS en vivo.
- **`assets/youtube-kit.html`** — Generador con descarga directa en PNG para:
  - **Miniaturas YouTube** (`1280 × 720 px`) personalizables por capítulo y símbolo (`0/1`, `ℝ`, `D`, `∇`, `Ĥ`, `|ψ⟩`).
  - **Banner del canal** (`2560 × 1440 px`) con guías opcionales de zona segura (`1546 × 423 px`).
  - **Avatar / foto de perfil** (`800 × 800 px`) con vista previa de recorte circular.
- **`scenes/`** — 4 escenas `1920 × 1080` listas para OBS Studio (sin servidor obligatorio, compatibles con `file://`):
  - `scenes/starting-soon.html` — Apertura con cuenta regresiva y lente hiperbólico animado.
  - `scenes/live-overlay.html` — Overlay **100% transparente** para tu pantalla de código/navegador + marco opcional de webcam.
  - `scenes/intermission.html` — Pantalla de pausa (*Breve pausa*) con lente ciclando entre operadores.
  - `scenes/ending.html` — Pantalla de cierre con invitación a `labs.gaugelife.me/viendo-operadores`.
- **`shared/`** — `tokens.css` (paleta exacta claro/oscuro), `lens.js` (motor del lente hiperbólico), `params.js` (parámetros por URL y escalado).
- **`exports/`** — Versiones vectoriales SVG listas (`viendo-operadores-avatar.svg` y `viendo-operadores-banner.svg`).

---

## Cómo cargar las escenas en OBS Studio

### Opción A — Sin servidor (Archivo local)
1. En OBS Studio, añade una fuente **Browser (Navegador)** a tu escena.
2. Marca **Local file (Archivo local)** y selecciona el `.html` dentro de `scenes/`.
3. Configura:
   - **Width:** `1920`
   - **Height:** `1080`
   - **FPS:** `30` (o `60`)
   - Marca **Shutdown source when not visible** y **Refresh browser when scene becomes active** (así la cuenta regresiva de *Starting Soon* se reinicia cada vez que cambias a esa escena).

### Opción B — Con parámetros dinámicos por URL (Recomendado para cambiar capítulo/tarea al vuelo)
Levanta un servidor local rápido en esta carpeta antes de tu stream:

```bash
python3 -m http.server 8787
```

Y usa en OBS (sin marcar *Local file*) URLs como:

- **Starting Soon:**
  `http://localhost:8787/scenes/starting-soon.html?chapter=Cap%C3%ADtulo%2002%20%C2%B7%20Vectores&sym=%E2%84%9D&task=Simulador%20de%20transformaciones&ep=STREAM%20%2302&mins=5`
- **Overlay En Vivo (con webcam abajo-derecha):**
  `http://localhost:8787/scenes/live-overlay.html?chapter=Cap.%2002%20%C2%B7%20Vectores&sym=%E2%84%9D&task=Programando%20Canvas%20en%20vivo&cam=br&name=VOL.%2001%20%C2%B7%20Santiago`
- **Overlay En Vivo (sin webcam, solo código):**
  Añade `&cam=off`.
- **Pausa (con cuenta regresiva opcional de 3 min):**
  `http://localhost:8787/scenes/intermission.html?chapter=Cap%C3%ADtulo%2002&sym=%E2%88%87&mins=3`
- **Cierre:**
  `http://localhost:8787/scenes/ending.html?chapter=Cap%C3%ADtulo%2002&sym=%C4%A4`

> **Tip para la webcam en `live-overlay.html`:** El marco mide exactamente `400 × 225 px` (`16:9`) con un margen de `26 px` abajo y `30 px` a la derecha (`cam=br`). En OBS, coloca tu fuente de cámara **debajo** del Browser Source y ajústala a `400 × 225` en esa esquina (con un filtro *Image Mask* redondeado de 20 px si quieres esquinas curvas perfectas).

### Parámetros soportados en todas las escenas

| Parámetro | Valores de ejemplo | Efecto |
|---|---|---|
| `mode` | `dark` (defecto) / `light` | Alterna entre modo oscuro editorial y papel claro |
| `chapter` | `Capítulo 01 · Operar números` | Nombre del capítulo activo |
| `sym` | `0/1`, `ℝ`, `D`, `∇`, `Ĥ`, `\|ψ⟩` | Símbolo matemático en la insignia |
| `task` | `Diseñando simulador de bits` | Descripción de lo que estás construyendo |
| `ep` | `STREAM #01` | Etiqueta de episodio (*Starting Soon*) |
| `mins` | `5` (o `0` para ocultar) | Cuenta regresiva en minutos |
| `node` | `0` (`ℝ`), `1` (`D`), `2` (`∇`), `3` (`Ĥ`) | Nodo activo inicial del lente hiperbólico |
| `cam` | `br`, `bl`, `tr`, `off` | Posición u ocultamiento del marco webcam (*Live Overlay*) |
| `name` | `VOL. 01 · Autor` o `off` | Etiqueta dentro del marco webcam |
| `bar` / `brand` / `top` | `on` / `off` | Oculta elementos individuales del overlay |
