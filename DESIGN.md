---
name: Arma tu pogo
description: Rock Editorial Premium — cartelera contemporánea de recitales y backstage operativo para la escena independiente de Rosario y Gran Rosario.
colors:
  canvas: "#0D0D0C"
  surface: "#171716"
  surface-elevated: "#222221"
  surface-hover: "#2B2B29"
  border-subtle: "#363633"
  border-control: "#7D7A74"
  foreground: "#F4EFE6"
  muted-foreground: "#A5A29C"
  subtle-foreground: "#98958F"
  disabled-foreground: "#787570"
  paper-light: "#F4EFE6"
  ink-dark: "#0D0D0C"
  brand-red: "#ED1C24"
  primary-action: "#B5121A"
  primary-action-hover: "#9A0F16"
  primary-action-active: "#820C12"
  signal-red: "#FF5C61"
  signal-red-hover: "#FF8084"
  focus-ring: "#FF5C61"
  success-text: "#4ADE80"
  success-bg: "#0D2818"
  success-border: "#1E5631"
  warning-text: "#FBBF24"
  warning-bg: "#2B1F07"
  warning-border: "#78530E"
  danger-text: "#FF6B70"
  danger-bg: "#2D0E12"
  danger-border: "#7F1D24"
  info-text: "#7DD3FC"
  info-bg: "#0C2233"
  info-border: "#1D4E73"
typography:
  editorial-display:
    fontFamily: "var(--font-editorial-display), var(--font-bebas-neue), Impact, sans-serif"
    fontSize: "clamp(3.15rem, 7.6vw, 6.6rem)"
    fontWeight: 800
    fontStyle: "italic"
    lineHeight: 0.88
    letterSpacing: "-0.015em"
  display:
    fontFamily: "var(--font-bebas-neue), Impact, sans-serif"
    fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "0.02em"
  headline:
    fontFamily: "var(--font-bebas-neue), Impact, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3rem)"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "0.025em"
  title:
    fontFamily: "var(--font-bebas-neue), Impact, sans-serif"
    fontSize: "clamp(1.35rem, 2vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "0.025em"
  body:
    fontFamily: "var(--font-geist-sans), system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  body-sm:
    fontFamily: "var(--font-geist-sans), system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "var(--font-geist-sans), system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.08em"
  mono:
    fontFamily: "var(--font-geist-mono), ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  none: "0px"
  xs: "2px"
  sm: "4px"
  md: "6px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  5: "20px"
  6: "24px"
  8: "32px"
  10: "40px"
  12: "48px"
  16: "64px"
components:
  button-primary:
    backgroundColor: "{colors.primary-action}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
  button-primary-hover:
    backgroundColor: "{colors.primary-action-hover}"
    textColor: "{colors.foreground}"
  button-primary-active:
    backgroundColor: "{colors.primary-action-active}"
    textColor: "{colors.foreground}"
  button-secondary:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.muted-foreground}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
  price-chip:
    backgroundColor: "{colors.paper-light}"
    textColor: "{colors.ink-dark}"
    typography: "{typography.mono}"
    rounded: "{rounded.xs}"
    padding: "6px 12px"
  event-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "16px"
---

# Design System: Arma tu pogo

## Overview

**Creative North Star: "Rock Editorial Premium"**

Arma tu pogo une dos momentos reales de la música independiente de Rosario y Gran Rosario dentro de una sola identidad visual: la calle y el escenario en vivo (**Cartelera & Fanzine Contemporáneo** en superficies públicas), y la organización rigurosa detrás de escena (**Backstage & Rider Técnico** en superficies privadas). El mockup aprobado (`docs/design/references/home-rock-editorial-premium.png`) constituye la referencia visual principal del producto y demuestra que una plataforma rockera puede sentirse auténtica, energética y contemporánea sin caer en clichés (llamas, neón, calaveras gratuitas, texturas ilegibles) ni en la estética genérica de dashboards SaaS oscuros.

Ambas caras comparten los mismos tokens de color, la misma arquitectura de contenedor, los mismos controles interactivos y la misma jerarquía tipográfica. Lo que cambia entre lo público y lo privado es el **volumen expresivo**: las páginas públicas dan protagonismo a la fotografía real en vivo, a los flyers originales de los eventos, a titulares de alto impacto y a acentos puntuales inspirados en papel impreso y serigrafía; las áreas privadas silencian toda decoración para priorizar lectura veloz, tablas estructuradas, estados inequívocos y acciones contextuales sin fricción.

**Key Characteristics:**
- **Una sola marca en dos registros:** misma paleta carbón mate + crema papel + rojo de señal, con acento editorial en público y precisión operativa en privado.
- **Autenticidad material sin ruido:** los recursos de papel rasgado y grano serigráfico aparecen únicamente en hitos editoriales públicos, nunca detrás de tablas, formularios o negociaciones.
- **Respeto absoluto por el contenido real:** el logo púa original es invariable, los flyers cargados por organizadores se muestran íntegros sin recortar información clave, y toda la interfaz usa español argentino con voseo.
- **Contraste objetivo WCAG 2.1 AA en diseño:** cada combinación de tokens fue calculada matemáticamente; el cumplimiento integral de WCAG solo se declarará tras verificar la implementación renderizada en navegador y con teclado/lector de pantalla.

---

## Colors

Una paleta sobria de carbón mate cálido y papel hueso que absorbe el protagonismo de los flyers y la fotografía en vivo, con tres roles diferenciados de rojo para proteger la legibilidad y la jerarquía.

### Primary (Sistema de Rojos por Rol)
- **Brand Red (`brand-red`)** (`#ED1C24`): rojo de identidad presente en el logo original. **Restringido por contraste:** solo se usa en elementos gráficos de marca, bordes/filetes estructurales, íconos grandes y bloques de texto display grande (≥24px regular o ≥18.66px bold, como el resaltado editorial de papel rasgado con tinta `#0D0D0C`). Nunca en texto chico ni fondo de botones con texto normal.
- **Primary Action (`primary-action`)** (`#B5121A`): rojo carmesí profundo para botones primarios (`Registrarse`, `Buscar fechas`, `Confirmar`, `Enviar oferta`). Garantiza **5.98:1** con tinta `#F4EFE6`. Estados: Hover `primary-action-hover` (`#9A0F16`, **7.47:1**), Active `primary-action-active` (`#820C12`, **9.12:1**).
- **Signal Red (`signal-red`)** (`#FF5C61`): rojo luminoso calibrado para legibilidad sobre fondos oscuros. Se usa en kickers editoriales (`ROSARIO · ESCENA INDEPENDIENTE`), sellos de fecha/horario en tarjetas (`DOM, 06 DE DIC · 17:00 HS`), enlaces textuales de acento y anillo de foco (`focus-ring`). Hover: `signal-red-hover` (`#FF8084`).

### Neutral (Superficies, Tintas y Papel)
- **Canvas (`canvas`)** (`#0D0D0C`): fondo base mate de toda la aplicación. Reemplaza `bg-slate-950`, `bg-black` y `#090909`.
- **Surface (`surface`)** (`#171716`): superficie principal de tarjetas, paneles, modales, filas de tabla e inputs en reposo.
- **Surface Elevated (`surface-elevated`)** (`#222221`): cabeceras de tabla, botones secundarios, paneles elevados y menús desplegables (`NotificationBell`).
- **Surface Hover (`surface-hover`)** (`#2B2B29`): estado hover de filas de tabla, botones secundarios/ghost e ítems interactivos.
- **Border Subtle (`border-subtle`)** (`#363633`): divisores horizontales, líneas de grilla y contorno de tarjetas estáticas.
- **Border Control (`border-control`)** (`#7D7A74`): borde mínimo obligatorio para controles interactivos (inputs, selects, textareas, checkboxes/radios sin marcar, botones secundarios), superando WCAG 1.4.11 (≥3:1) incluso sobre `surface-hover` (**3.32:1**).
- **Foreground (`foreground`)** (`#F4EFE6`): tinta principal crema cálido para titulares, cuerpo y valores clave.
- **Muted Foreground (`muted-foreground`)** (`#A5A29C`): texto secundario, metadatos de lugar/dirección, descripciones y navegación inactiva.
- **Subtle Foreground (`subtle-foreground`)** (`#98958F`): placeholders de inputs, timestamps relativos, encabezados de columna y aclaraciones auxiliares, manteniendo ≥4.5:1 incluso sobre `surface-hover` (**4.75:1**).
- **Disabled Foreground (`disabled-foreground`)** (`#787570`): texto de controles deshabilitados (combinado con `cursor-not-allowed` y `opacity: 0.6`).
- **Paper Light (`paper-light`)** (`#F4EFE6`) + **Ink Dark (`ink-dark`)** (`#0D0D0C`): par de alto contraste inspirado en papel impreso para chips informativos de precio de entrada (`$10.000`, `GRATIS`) y bandas editoriales de título (`PRÓXIMAS FECHAS`).

### Semantic (Estados de Negocio y Feedback)
- **Success:** texto `success-text` (`#4ADE80`), fondo `success-bg` (`#0D2818`), borde `success-border` (`#1E5631`). Usado en `PUBLICADO`, `ACORDADO`, `ACEPTADA`, `COMPLETADO` y confirmaciones de acción.
- **Warning:** texto `warning-text` (`#FBBF24`), fondo `warning-bg` (`#2B1F07`), borde `warning-border` (`#78530E`). Usado en `PENDIENTE` (postulación en espera) y avisos no bloqueantes (ej. fechas bloqueadas por contratos activos).
- **Danger:** texto `danger-text` (`#FF6B70`), fondo `danger-bg` (`#2D0E12`), borde `danger-border` (`#7F1D24`). Usado en `CANCELADO`, `RECHAZADA`, errores de validación y alertas destructivas.
- **Info / Active Negotiation:** texto `info-text` (`#7DD3FC`), fondo `info-bg` (`#0C2233`), borde `info-border` (`#1D4E73`). Usado en `NEGOCIANDO` y `PROPUESTA` (oferta vigente), diferenciándolos claramente de los estados históricos inactivos (`CANCELADA`, `CONTRAOFERTADA`, que usan neutro `muted-foreground` sobre `surface-elevated`).

### Validación matemática de contraste (objetivo WCAG 2.1 AA, pendiente de verificación renderizada)

| Combinación | Hex A / Hex B | Ratio exacto | Nivel teórico | Uso permitido |
|---|---|---:|---|---|
| `foreground` sobre `canvas` | `#F4EFE6` / `#0D0D0C` | **16.98:1** | AAA | Todo texto y titular |
| `foreground` sobre `surface` | `#F4EFE6` / `#171716` | **15.66:1** | AAA | Texto en cards, inputs y tablas |
| `foreground` sobre `surface-elevated` | `#F4EFE6` / `#222221` | **13.90:1** | AAA | Botones secundarios y popovers |
| `foreground` sobre `surface-hover` | `#F4EFE6` / `#2B2B29` | **12.39:1** | AAA | Hover en filas, botones y menús |
| `muted-foreground` sobre `surface` | `#A5A29C` / `#171716` | **7.05:1** | AAA | Subtítulos, metadatos, tabs inactivos |
| `muted-foreground` sobre `surface-hover` | `#A5A29C` / `#2B2B29` | **5.57:1** | AA | Texto secundario en estado hover |
| `subtle-foreground` sobre `canvas` | `#98958F` / `#0D0D0C` | **6.51:1** | AA | Texto auxiliar sobre fondo base |
| `subtle-foreground` sobre `surface` | `#98958F` / `#171716` | **6.01:1** | AA | Placeholders y labels de tabla |
| `subtle-foreground` sobre `surface-elevated` | `#98958F` / `#222221` | **5.33:1** | AA | Metadatos en paneles elevados |
| `subtle-foreground` sobre `surface-hover` | `#98958F` / `#2B2B29` | **4.75:1** | AA | Metadatos en filas hover |
| `foreground` sobre `primary-action` | `#F4EFE6` / `#B5121A` | **5.98:1** | AA | Botones primarios de cualquier tamaño |
| `foreground` sobre `primary-action-hover` | `#F4EFE6` / `#9A0F16` | **7.47:1** | AAA | Hover botón primario |
| `foreground` sobre `primary-action-active` | `#F4EFE6` / `#820C12` | **9.12:1** | AAA | Active botón primario |
| `foreground` sobre `brand-red` | `#F4EFE6` / `#ED1C24` | **3.83:1** | **Solo ≥24px / UI** | **Prohibido en botones y texto normal** |
| `ink-dark` sobre `brand-red` | `#0D0D0C` / `#ED1C24` | **4.44:1** | **Solo ≥24px / 18.66px bold** | Resaltado display (`POGO?`) ≥48px |
| `ink-dark` sobre `paper-light` | `#0D0D0C` / `#F4EFE6` | **16.98:1** | AAA | Chips de precio (`$10.000`, `GRATIS`) y banda editorial |
| `signal-red` sobre `canvas` | `#FF5C61` / `#0D0D0C` | **6.44:1** | AA | Kickers, links y foco sobre fondo base |
| `signal-red` sobre `surface` | `#FF5C61` / `#171716` | **5.94:1** | AA | Fechas en cards, labels destacados, links |
| `signal-red` sobre `surface-elevated` | `#FF5C61` / `#222221` | **5.27:1** | AA | Enlaces/indicadores en popovers |
| `signal-red` sobre `surface-hover` | `#FF5C61` / `#2B2B29` | **4.70:1** | AA | Enlaces/señales en filas hover |
| `signal-red-hover` sobre `surface` | `#FF8084` / `#171716` | **7.41:1** | AAA | Hover enlaces de acento |
| `focus-ring` sobre `canvas` / `surface` / `elevated` | `#FF5C61` / fondos | **5.27–6.44:1** | AA UI | Anillo de foco visible (`outline: 2px`) |
| `border-control` sobre `canvas` | `#7D7A74` / `#0D0D0C` | **4.54:1** | AA UI | Controles sobre fondo base |
| `border-control` sobre `surface` | `#7D7A74` / `#171716` | **4.19:1** | AA UI (≥3:1) | Bordes de inputs, radios y botones secundarios |
| `border-control` sobre `surface-elevated` | `#7D7A74` / `#222221` | **3.72:1** | AA UI (≥3:1) | Controles sobre superficie elevada |
| `border-control` sobre `surface-hover` | `#7D7A74` / `#2B2B29` | **3.32:1** | AA UI (≥3:1) | Controles en estado hover |
| `border-subtle` sobre `canvas` | `#363633` / `#0D0D0C` | **1.60:1** | Solo decorativo | Divisores y grillas no interactivas |
| `success-text` sobre `success-bg` | `#4ADE80` / `#0D2818` | **9.04:1** | AAA | Badges y alertas de éxito |
| `warning-text` sobre `warning-bg` | `#FBBF24` / `#2B1F07` | **9.66:1** | AAA | Badges y alertas pendientes |
| `danger-text` sobre `danger-bg` | `#FF6B70` / `#2D0E12` | **6.41:1** | AA | Badges y errores destructivos |
| `info-text` sobre `info-bg` | `#7DD3FC` / `#0C2233` | **9.75:1** | AAA | Badges de negociación activa |

### Named Rules
**The Three-Red Discipline Rule.** `#ED1C24` pertenece a la marca y al impacto display; `#B5121A` a las acciones primarias; `#FF5C61` a señales textuales y foco sobre oscuro. Intercambiarlos rompe contraste y degrada la jerarquía.

**The Chromatic Restraint Guide.** Como guía de composición de interfaz, el rojo en controles, fondos de UI y señales debe mantenerse contenido (aprox. ≤10% de la cromática de la interfaz) para que conserve fuerza de foco. Esta guía **no** restringe el contenido rojo presente en fotografías de recitales, flyers de bandas o elementos editoriales puntuales.

**The Native Dark Control Rule.** `:root` declara `color-scheme: dark` para que inputs nativos (`datetime-local`, `search`, scrollbars, radios y checkboxes) jamás rendericen cajas blancas estridentes sobre `#171716`.

---

## Typography

**Editorial Impact Font:** `Barlow Condensed ExtraBold Italic` (`--font-editorial-display` en `app/layout.tsx`, peso `800`, estilo `italic`, fallback: `var(--font-bebas-neue), Impact, sans-serif`) — **uso exclusivo** para titulares de impacto editorial (`Hero H1`, resaltado `POGO?`, banda `PRÓXIMAS FECHAS` y cierre editorial del Footer `LA ESCENA ESTÁ VIVA. / HACÉ QUE SUENE.`). Prohibido utilizar `Barlow Condensed` como fuente de cuerpo, formularios, tablas o interfaz operativa.  
**Secondary Display & Wordmark Font:** `Bebas Neue` (`--font-bebas-neue` en `app/layout.tsx`, fallback: `Impact, sans-serif`) — wordmark `ARMA TU POGO`, títulos de tarjetas de eventos/proyectos y encabezados de pantallas internas.  
**Body & UI Font:** `Geist` (`--font-geist-sans` en `app/layout.tsx`, fallback: `system-ui, sans-serif`) — navegación, cuerpo, botones, formularios, modales y tablas.  
**Numeric / Mono Font:** `Geist Mono` (`--font-geist-mono` en `app/layout.tsx`, fallback: `ui-monospace, monospace`) — precios, cachés, cupos, fechas y horarios 24h (`tabular-nums`).

**Character:** contraste nítido entre el impacto grueso e inclinado natural de `Barlow Condensed 800 Italic` en los hitos editoriales, la energía vertical de afiche de `Bebas Neue` en títulos y wordmark, y la precisión legible de `Geist` / `Geist Mono` en interfaz y datos.

### Carácter tipográfico editorial (consolidado en Fase 4A)
- Los titulares de impacto editorial (`¿CUÁL ES TU PRÓXIMO POGO?`, `PRÓXIMAS FECHAS`, `LA ESCENA ESTÁ VIVA. / HACÉ QUE SUENE.`) usan directamente `Barlow Condensed` peso `800` `italic` (`.font-editorial-display`), eliminando inclinaciones artificiales (`transform: skewX(...)`) y garantizando trazos gruesos, compactos y sin recorte de caracteres (`overflow: visible` + aire lateral en cursiva).
- En los destacados sobre papel rojo (`POGO?`, `HACÉ QUE SUENE.`), se usa `ink-dark` (`#0D0D0C`) sobre `public/branding/editorial/paper-red.webp`; en `PRÓXIMAS FECHAS`, `ink-dark` sobre `public/branding/editorial/paper-cream.webp` con subrayado `brand-red`.

### Hierarchy
- **Display** (`Bebas Neue`, 400, `clamp(3rem, 6.2vw, 5.25rem)`, `line-height: 0.92`, uppercase): exclusivo del `h1` hero en Home.
- **Headline** (`Bebas Neue`, 400, `clamp(2rem, 3.6vw, 3rem)`, `line-height: 0.96`, uppercase): títulos `h1` de páginas internas (`/events`, `/projects`, detalles, dashboards) y bandas editoriales (`PRÓXIMAS FECHAS`).
- **Title** (`Bebas Neue`, 400, `clamp(1.35rem, 2vw, 1.75rem)`, `line-height: 1.05`, uppercase): nombres de eventos en cards, nombres de proyectos musicales y títulos de secciones/modales.
- **Subhead / UI Heading** (`Geist`, 600, `1rem`–`1.125rem`, `line-height: 1.35`, sentence case): subtítulos operativos, títulos de sub-bloques en dashboards, ítems de los 4 pilares y cabeceras de notificación.
- **Body** (`Geist`, 400, `0.9375rem` / 15px, `line-height: 1.55`, medida máxima `65ch`): descripciones de eventos, biografías de proyectos, mensajes de postulación y negociación.
- **Body Small** (`Geist`, 400–500, `0.875rem` / 14px, `line-height: 1.5`): celdas de tabla, navegación, inputs, botones y estados vacíos.
- **Label / Kicker** (`Geist`, 600, `0.75rem` / 12px, `letter-spacing: 0.08em`, uppercase): kickers de sección, labels de formulario, encabezados de tabla y badges.
- **Mono / Data** (`Geist Mono`, 500–700, `0.8125rem`–`0.9375rem`, `font-variant-numeric: tabular-nums`): precios de entrada (`$10.000`, `GRATIS`), cachés (`$50.000`), fechas/horarios 24h (`17:00 HS`), cupos (`1/3`) y numeración editorial (`01`, `02`).

### Named Rules
**The Display-Never-Works Rule.** `Bebas Neue` jamás se usa para párrafos, inputs, selects, celdas de tabla, mensajes de error ni etiquetas de botones largos. En superficies privadas su uso se limita al título principal de pantalla y encabezados de sección.

**The 24-Hour Tabular Rule.** Toda hora se formatea en 24h sin `a. m. / p. m.` (`17:00 hs` o `17:00 HS`), toda fecha capitaliza solo la primera letra (`Domingo 6 de diciembre`), y todo monto o cupo usa `tabular-nums` para alinear columnas sin saltos.

---

## Layout

### Contenedores maestros (público editorial vs. operativo)
- **Contenedor editorial público (`.atp-editorial-container`):** `max-width: 88rem` (`1408px`) con `width: 100%`, `padding-inline: clamp(1rem, 2.75vw, 2.25rem)` y `margin-inline: auto`. Alinea en un mismo eje el `Navbar` público, el Hero, el buscador, los 4 pilares, la cartelera `Próximas fechas` y el `Footer` editorial de la Home.
- **Contenedor operativo (`.atp-container`):** `max-width: 80rem` (`1280px`) con `width: 100%`, `padding-inline: clamp(1rem, 3vw, 2rem)` y `margin-inline: auto`. Usado en dashboards, páginas de detalle, formularios, `Navbar` de dashboard y `Footer` compacto operativo.
- **Regla de implementación crítica:** definir `max-width` y `width: 100%` en una única clase de contenedor (nunca combinar `width: min(...)` en `@layer components` con `w-full` en utilities).

### Escala de espaciado (múltiplos de 4px)
- Micro (icono-texto, label-input): `4px`–`8px` (`spacing.1`–`spacing.2`).
- Intra-componente (padding de cards, gap entre campos): `12px`–`20px` (`spacing.3`–`spacing.5`).
- Entre bloques operativos (dashboards): `24px`–`32px` (`spacing.6`–`spacing.8`).
- Entre secciones editoriales (superficies públicas): `40px`–`64px` (`spacing.10`–`spacing.16`).

### Comportamiento de grillas según volumen real de datos (0, 1, 2 o 3+ eventos)
- **Prohibido centrar grillas incompletas con columnas fijas angostas** (se elimina `repeat(3, minmax(0, 16.875rem))` + `justify-content: center`).
- **Home — Muro editorial de afiches (`EventCard` variantes `editorial-featured` y `editorial-poster`):**
  - `0 eventos`: estado vacío editorial (`EmptyState` con `calendario-256.webp`) a ancho controlado (`max-width: 34rem`) con copy claro y acción de recuperación.
  - `1 evento` (`variant="editorial-featured"`): tarjeta destacada compacta (`max-width: 40rem` / `640px`, alineada al eje izquierdo) con flyer `4:5` de `13rem` (`208px`) a la izquierda y ficha compacta a la derecha sin espacios verticales muertos.
  - `2 eventos` (`variant="editorial-poster"`): muro vertical de 2 columnas (`max-width: 48rem`) en `sm+`.
  - `3 eventos` (`variant="editorial-poster"`): muro vertical de 3 columnas (`max-width: 74rem`) en `lg+`.
  - `4+ eventos` (`variant="editorial-poster"`): muro vertical fluido de `1` (`<640px`), `2` (`sm`), `3` (`lg`) y `4` (`xl`) columnas, siempre alineado al inicio.
- **`/events` y páginas públicas de descubrimiento (patrón consolidado en Fase 4B.1):**
  - **Encabezado editorial compacto (sin Hero fotográfico obligatorio):** kicker regional + `<h1>` en `Barlow Condensed 800 Italic` con recurso `paper-red.webp` + descripción breve en `Geist`, dentro de `.atp-editorial-container` (`88rem`) sobre `.home-editorial-surface` y decoración periférica `editorial-edge.webp` solo en `xl+`.
  - **Buscador compartido (`EventSearchBar`):** mismo lenguaje visual del buscador de Home con línea de filtros activos (`Limpiar filtros`) y resumen discreto de cantidad real de resultados (`atp-mono`, `subtle-foreground`).
  - **Muro editorial de afiches (`EventCard` `editorial-poster` / `MusicianEventCard`):** alineado a la izquierda. En mobile (`<640px`), ocupa el `100%` del ancho del contenedor para alinearse con el buscador; en `sm+` mantiene dimensiones naturales cuando hay pocos resultados (`1` evento `sm:max-w-[22rem]`, `2` eventos `sm:max-w-[46rem]`, `3` eventos `lg:max-w-[70rem]`, `4+` eventos hasta `4` columnas en `xl`). Reutiliza `EditorialFlyerVisual` y `EmptyState` diferenciando ausencia de eventos vs. filtros sin resultados.
  - **Footer según contexto:** `Footer` `variant="editorial"` en vista pública y `variant="compact"` en contextos operativos (ej. músico autenticado).
- **Directorio editorial de artistas (`/projects`, patrón consolidado en Fase 4B.2):**
  - Diferenciado visualmente del muro de afiches de `/events`: transmite el carácter de un directorio editorial contemporáneo de bandas y solistas.
  - **Encabezado editorial compacto:** kicker `ROSARIO · LA ESCENA INDEPENDIENTE`, `<h1>` `BANDAS Y PROYECTOS` en `Barlow Condensed 800 Italic` con `paper-red.webp` destacando `PROYECTOS` y descripción breve en `Geist`, dentro de `.atp-editorial-container` (`88rem`) sobre `.home-editorial-surface`.
  - **Buscador editorial:** contenedor unificado con campos proporcionados en desktop **45% (`Nombre o descripción`) / 30% (`Género`) / 25% (`Ciudad`)**, manteniendo el botón primario `Buscar artistas →` fuera de esas proporciones, más resumen discreto con la cantidad real de resultados (`N proyecto encontrado` / `N proyectos encontrados`).
  - **Grilla responsiva según volumen:** en mobile (`<640px`), listado vertical de tarjetas horizontales compactas (`1` columna) con separador inferior discreto; en `sm+`, grilla vertical alineada a la izquierda con anchos naturales acotados cuando hay pocos resultados (`1` proyecto `sm:max-w-[18.5rem]`, `2` proyectos `sm:max-w-[39rem]`, `3` proyectos `lg:max-w-[60rem]`, `4+` proyectos hasta `4` columnas en `xl`).
  - **Footer según contexto:** `Footer` `variant="editorial"` en vista pública y `variant="compact"` en contextos operativos.
- **Detalle de recital (`/events/[id]`, patrón consolidado en Fase 4C.1):**
  - Contenedor editorial público `.atp-editorial-container` (`88rem`) sobre `.home-editorial-surface` (`editorial-grain.webp`) con `editorial-edge.webp` en `xl+` y enlace discreto `← Volver a la cartelera` (`/events`).
  - **Composición desktop (`md+`):** dos columnas (`34%` flyer `4:5` protagonista a la izquierda reutilizando `EditorialFlyerVisual`; `66%` a la derecha con kicker regional, `StatusBadge` con lenguaje público natural `Fecha confirmada` / `En curso` / `Finalizado` / `Cancelado`, acción secundaria `Compartir recital` con Web Share API + alternativa al portapapeles, titular `Barlow Condensed 800 Italic` con `paper-red.webp` solo en títulos cortos/medios, metadatos con `CalendarDays`/`MapPin`/`User`, bloque protagonista `ENTRADA GENERAL` con ícono `Ticket` y monto en `Geist Mono` sobre papel crema con aclaración de precio informativo sin compra online, y sección `Sobre el recital` integrada en la misma columna derecha debajo del precio cuando existe descripción real).
  - **Orden mobile (`<768px`):** `Volver a la cartelera` → título, estado y `Compartir recital` → fecha, horario, lugar y `ENTRADA GENERAL` → flyer `4:5` íntegro → `Sobre el recital` → `Bandas confirmadas` → participación según usuario → `Footer`.
  - **Bandas confirmadas:** fichas horizontales compactas adaptables (`EditorialProjectVisual` con foto/logo real o `project-placeholder.webp`, género en `signal-red`, nombre en `Bebas Neue` y `Ver perfil →` secundario), mostrando exclusivamente artistas confirmados sin duplicar ocupación ni exponer capacidad máxima al público.
  - **Participación musical diferenciada por rol (filtrada server-side):** visitantes sin sesión nunca reciben `cacheOfrecido` ni `cantidadMusicosRequerida` (ven solo una convocatoria compacta con CTA de inicio de sesión cuando el evento acepta postulaciones); músicos autenticados y organizadores propietarios ven caché ofrecido destacado, capacidad/cupos con barra discreta + texto explícito y las acciones autorizadas (`EventParticipationPanel` / acceso al panel); organizadores ajenos no acceden a datos operativos de eventos de terceros.
  - **Footer:** `Footer` `variant="editorial"` en vista pública sin sesión y `variant="compact"` en contexto autenticado operativo.
- **Detalle de proyecto (`/projects/[id]`, patrón consolidado en Fase 4C.2):**
  - Dossier artístico profesional dentro de `.atp-editorial-container` (`88rem`) sobre `.home-editorial-surface` (`editorial-grain.webp`) con `editorial-edge.webp` en `xl+` y enlace discreto `← Volver a bandas y proyectos` (`/projects`).
  - **Composición desktop (`md+`):** dos columnas (`34%` imagen cuadrada `1:1` protagonista a la izquierda reutilizando `EditorialProjectVisual` y `project-placeholder.webp`; `66%` a la derecha con kicker regional, botón `Compartir perfil` vía `ShareButton`, nombre del artista en `Barlow Condensed 800 Italic` con `paper-red.webp` solo en nombres cortos/medios de 2+ palabras, género musical + ciudad + reputación destacada con `RockStarRating` clicable hacia el historial, biografía integrada y enlaces externos reales con detección de plataforma). Se elimina cualquier sección redundante de "Datos del proyecto" y no se renderizan bloques vacíos cuando faltan biografía o enlaces.
  - **Orden mobile (`<768px`):** `Volver a bandas y proyectos` → nombre, género, ciudad y reputación (+ `Compartir perfil`) → imagen cuadrada centrada (`mx-auto`) → biografía y enlaces → bloque de contratación según permisos → historial de valoraciones (`REPUTACIÓN EN LA ESCENA`) → `Footer`.
  - **Reputación en la escena (`REPUTACIÓN EN LA ESCENA`):** sección protagonista con promedio numérico en `Geist Mono` formateado en español de Argentina (`es-AR`, coma decimal `3,5`, `4,7`), escala de 5 estrellas `RockStarRating` (`30px`) con relleno proporcional decimal, distribución real de `5` a `1` con `RockStarIcon`, reseñas individuales con autor en `foreground`, `RockStarRating` (`20px`) + puntaje textual explícito y fecha, y estado vacío atractivo con `RockHandIcon` cuando no existen valoraciones (nunca puntuación `0`).
  - **Contratación diferenciada por rol y privacidad server-side del caché orientativo (`cacheAproximado`):** el caché orientativo es información operativa visible únicamente para organizadores autenticados y el músico propietario del proyecto (tanto en `/projects/[id]` como en `/projects`, filtrado server-side y retirado de los endpoints públicos `/api/proyectos/buscar` y `/api/publico/proyectos/[proyectoId]`). Organizadores ven caché orientativo en `Geist Mono` + aclaración de valor sujeto a negociación + `DeferredInviteModal`; propietarios ven su caché y enlace a `/dashboard/musician`; visitantes ven una convocatoria compacta para organizadores sin revelar montos; otros músicos no ven bloque de contratación ni caché.
  - **Footer:** `Footer` `variant="editorial"` en contextos públicos y `variant="compact"` en contextos operativos autenticados.
- **Autenticación (`/auth/login`, patrón consolidado en Fase 5A):**
  - `AuthShell` `variant="editorial"` con composición **Split Screen Editorial** en desktop (`lg+`, `55/45`): panel fotográfico izquierdo (`auth-login-hero.optimized.webp`) con marca superior, scrim editorial, borde periférico `editorial-edge.webp` y bloque editorial inferior (`ROSARIO · ESCENA INDEPENDIENTE` + titular `Barlow Condensed 800 Italic` con `paper-red.webp`); panel derecho sobre `.home-editorial-surface` con enlace `Volver al inicio` alineado al eje del formulario.
  - **Mobile/tablet (`<lg`):** flujo continuo de arriba hacia abajo (sin centrado vertical forzado): fotografía superior a ancho completo con header integrado (`Arma tu pogo` + `Volver al inicio`), transición orgánica de papel rasgado (`clip-path` irregular + fibra crema SVG sin segunda línea horizontal), titular editorial con `paper-red.webp`, formulario integrado directamente sobre el fondo carbón con grain (sin tarjeta flotante ni sombras), cierre regional `ROSARIO · ESCENA INDEPENDIENTE` y fragmento discreto de `editorial-edge.webp` en la esquina inferior derecha.
  - **Controles y cierre:** inputs sin tarjeta contenedora con iconografía discreta (`Mail`, `Lock`), botón accesible para mostrar/ocultar contraseña (`Eye`/`EyeOff`), validación inline con Zod, botón primario de ancho completo y cierre hacia el registro separado únicamente por espaciado vertical (sin separadores ornamentales ni puntos rojos).
- **Dashboards y Workspace autenticado (`/dashboard/musician`, `/dashboard/musician/projects`, `/dashboard/organizer`):**
  - **Shell autenticado (`AuthenticatedShell`, `WorkspaceNavigation`, `WorkspaceHeader`, consolidado en Fase 5B y evolucionado en Fase 5C.2):** contenedor operativo `.atp-workspace-container` (`max-width: 90rem`, gutters fluidos) montado una única vez desde `app/dashboard/musician/layout.tsx` (sin shells duplicados) con sidebar fija en desktop (`lg+`, `14.5rem`, fondo `surface`, borde derecho `border-subtle/80`), navegación de 4 destinos reales (`Mi panel` `/dashboard/musician`, `Buscar fechas` `/events`, `Mis proyectos` `/dashboard/musician/projects`, `Mi actividad` `/dashboard/musician#musician-activity`) con soporte opcional `activeItemOverride`, motivo monocromático sutil `valoracion-256.webp` y bloque de cuenta + `LogoutButton`; topbar contextual sticky (`WorkspaceHeader`) con título de sección en desktop y `NotificationBell` + menú de cuenta con nombre del usuario y cierre de sesión tanto en desktop como en mobile; navegación inferior fija de 4 ítems en `<lg` respetando `env(safe-area-inset-bottom)` y objetivos táctiles `≥44px`.
  - **Dashboard principal del músico (`MusicianDashboardOverview`, consolidado en Fase 5C.1 — Rock Editorial Workspace):** reemplaza el encabezado lineal anterior por una composición orientada a acción sobre datos reales derivados (`lib/musician-dashboard-overview.ts`, proyectando explícitamente objetos planos sin instancias `Prisma.Decimal` hacia Client Components):
    1. **Bienvenida editorial:** kicker `TU ESPACIO EN LA ESCENA` (`signal-red`), saludo `HOLA, {NOMBRE}.` en `Barlow Condensed 800 Italic`, subtítulo contextual según pendientes/fechas, textura atmosférica sutil (`home-hero.optimized.webp` con máscara lateral solo en `md+`) y CTA primario único `Buscar fechas →`.
    2. **Resumen operativo (4 KPIs reales):** *Proyectos activos*, *Próximas fechas*, *Negociaciones activas* (borde `danger-border/70` cuando > 0) y *Reputación* (`RockStarRating` compacta); 4 columnas en `lg+` y grilla `2×2` en mobile (donde aparece debajo de *Requiere tu atención*).
    3. **Requiere tu atención:** prioridad operativa (2do bloque en mobile, 3ro en desktop) con badge contador, filas con filete izquierdo `brand-red`, fecha y monto en `Geist Mono`, enlace al recital y acción contextual hacia la pestaña correspondiente de `MusicianEngagements`, o estado vacío positivo (`Estás al día.`).
    4. **Distribución inferior de 2 columnas (`lg+`, `1.35fr / 1fr`):** *Mis próximas fechas* (sellos de día/mes, `StatusBadge`, horario 24h y monto pactado en `Geist Mono`) y *Mis proyectos* (resumen compacto con `ProjectImage`, género, estado activo/inactivo y accesos directos hacia `/dashboard/musician/projects`, sin duplicar la pantalla completa de gestión en el dashboard principal).
  - **Mis proyectos musicales (`/dashboard/musician/projects`, consolidado en Fase 5C.2 / 5C.2.1 / 5C.2.2):** pantalla independiente (`MusicianProjectsView`) dentro del layout compartido del músico:
    - **Encabezado:** kicker `TU MÚSICA, TUS PROYECTOS` (`signal-red`), titular `MIS PROYECTOS MUSICALES` en `Barlow Condensed 800 Italic`, descripción `Administrá tus bandas y propuestas artísticas.`, contador real en `Geist Mono` (`N proyecto(s) registrado(s)`) y CTA primario `Crear proyecto musical` (ancho completo en mobile), sin fotografías decorativas adicionales.
    - **Grilla y estados:** estado vacío con borde discontinuo, ícono `Music2` y CTA de alta sin contenido ficticio; `1` proyecto acotado a `max-w-[33.5rem]` (sin estiramiento artificial); `2+` proyectos en grilla equilibrada `max-w-[68rem]` de `2` columnas en `xl+` y `1` columna horizontal compacta en `<xl` desde `320px`.
    - **Continuidad hacia el perfil público propio (`/projects/[id]`):** cuando el músico autenticado es propietario del proyecto, el dossier editorial conserva su estética pública pero se monta dentro de `AuthenticatedShell` con `sectionTitle="Perfil público"`, `activeItemOverride="projects"` (manteniendo `Mis proyectos` activo en la navegación), regreso contextual `← Volver a mis proyectos` (`/dashboard/musician/projects`) y enlace `Administrar en mis proyectos`. Visitantes, organizadores y otros músicos conservan intacta la navegación pública (`Navbar` + `← Volver a bandas y proyectos`).
  - **Dashboard del organizador (`/dashboard/organizer`):** mantiene el contenedor `.atp-container` (`80rem`), separación por divisores `1px` y tablas responsivas hasta su fase específica.

### Breakpoints normativos
- **Mobile estrecho (`320px`–`379px`):** 1 columna en pilares debajo de `350px` (2 columnas desde `350px`), `Registrarse` reubicado dentro del menú móvil para garantizar `0px` de overflow, encabezado `Próximas fechas` con `Ver todas →` en la misma fila desde `360px` (o apilado compacto en `320px`).
- **Mobile estándar (`390px`–`430px`):** pilares en grilla compacta de 2 columnas sin tarjetas, encabezado `Próximas fechas` + `Ver todas →` alineados en una sola fila con objetivos táctiles `min-height: 44px`.
- **Tablet:** `768px` (`md`, grillas de 2 columnas, barra de búsqueda en fila).
- **Desktop estándar:** `1024px`–`1280px` (`lg`–`xl`, grillas de 2–3 columnas, tablas en columnas reales).
- **Desktop amplio:** `1440px` (contenedor editorial público `88rem` / operativo `80rem`).

---

## Elevation & Depth

El sistema es **plano por defecto con estratificación tonal y líneas finas (`1px`)**, sin sombras difusas ni glassmorphism. La profundidad se comunica mediante el escalón controlado entre `canvas` (`#0D0D0C`) → `surface` (`#171716`) → `surface-elevated` (`#222221`), reforzado por `border-subtle` (`#363633`).

### Shadow Vocabulary
- **Flat / Rest (`none`):** todas las tarjetas, tablas, inputs y paneles en página.
- **Popover / Dropdown (`0 12px 32px rgba(0, 0, 0, 0.55)`):** exclusivamente en `NotificationBell` desplegado y menús flotantes.
- **Modal / Drawer (`0 24px 64px rgba(0, 0, 0, 0.72)`):** exclusivamente en diálogos modales y paneles laterales sobre backdrop `rgba(13, 13, 12, 0.78)` (sin `backdrop-filter: blur()` pesado en superficies grandes).

### Tratamiento de texturas, papel rasgado y movimiento
- **Recursos editoriales aprobados (`public/branding/editorial/`):** activos propios optimizados (`paper-red.webp` para destacados `POGO?`, `RECITALES`, `PROYECTOS`, `HACÉ QUE SUENE.` y titulares de autenticación, `paper-cream.webp` para la banda `PRÓXIMAS FECHAS`, `editorial-grain.webp` para la superficie carbón `.home-editorial-surface`, `editorial-edge.webp` para bordes periféricos rasgados con máscaras de fundido suave, `project-placeholder.webp` `1024×1024` para proyectos musicales sin imagen, y `rating-star.svg` + referencia `rating-star.png` para el sistema de puntuación Rock Star). Reemplazan cualquier recorte geométrico/SVG artificial. **Prohibido** aplicar `filter: blur()` sobre texturas de fondo. **Cero texturas** en `/dashboard/*`, tablas, formularios operativos y modales.
- **Movimiento:** transiciones breves y secas (`150ms–180ms cubic-bezier(0.2, 0, 0, 1)`) solo en propiedades compuestas (`color`, `background-color`, `border-color`, `opacity`, `transform`). Toda animación respeta `@media (prefers-reduced-motion: reduce)` preservando cambios de estado sin desplazamiento.

### Named Rules
**The Flat-Backstage Rule.** En superficies privadas, toda jerarquía se resuelve con tipografía, alineación, espacio y un borde `1px`. Queda prohibido anidar tarjetas dentro de tarjetas o usar sombras para separar bloques operativos.

---

## Shapes

Geometría **firme, arquitectónica y de afiche impreso**, alejada de las cápsulas redondeadas genéricas de SaaS:
- **Controles interactivos (`rounded.sm` = `4px`):** botones, inputs, selects, textareas, tabs tipo botón y badges de estado.
- **Contenedores y tarjetas (`rounded.md` = `6px`):** tarjetas de eventos y proyectos, paneles, modales y dropdown de notificaciones.
- **Etiquetas de papel impreso (`rounded.xs` = `2px`):** chips informativos de precio (`$10.000`, `GRATIS`) y etiquetas editoriales compactas.
- **Sin píldoras `rounded-full`:** se retira `rounded-full` de `StatusBadge` (se conserva únicamente en indicadores puntuales de 8px como el punto de notificación no leída o el contador numérico circular sobre la campana).
- **Recortes rasgados (clip-path / SVG):** exclusivamente en el resaltado de palabra clave del Hero (`POGO?`) y la cinta editorial de título de cartelera pública (`PRÓXIMAS FECHAS`). Nunca en componentes operativos ni formularios.

---

## Components

### Navbar y Footer
- **Carácter:** franja sólida y sobria que orienta sin competir con el contenido.
- **Navbar:** `min-height: 68px–76px`, fondo `canvas` (`#0D0D0C`) **100% sólido y opaco al scrollear** con borde inferior `1px solid border-subtle`, alineado a `.atp-editorial-container` (`88rem`) en vista pública y `.atp-container` (`80rem`) en dashboard.
  - Izquierda: logo original (`arma-tu-pogo-logo.optimized.webp`, 40–48px) + divisor vertical `1px` + wordmark `ARMA TU POGO` en `Bebas Neue` (`1.55rem`–`1.95rem`, área táctil mínima `44×44px`).
  - Centro (público, `lg+`): enlaces principales en `Geist` `15px`: **Cartelera** (`/events`) y **Bandas y proyectos** (`/projects`). Estado activo marcado con tinta `foreground` semibold y subrayado inferior `2px solid brand-red`. Se omite *¿Cómo funciona?* de la navegación (los 4 pilares `#como-funciona` viven directamente visibles dentro de la composición del Hero).
  - Derecha (no logueado): `Ingresar` (`button-ghost` en tinta `foreground`) + `Registrarse` (`button-primary`).
  - Derecha (logueado en vista pública): `NotificationBell` + `Mi Panel` (`button-primary`) + `Cerrar sesión` (`button-ghost`, **nunca rojo primario**).
  - Derecha (logueado en dashboard): `NotificationBell` + navegación por rol (`Buscar Fechas` o `Buscar Bandas`, `Mi Perfil`) + `Cerrar sesión` (`button-ghost`).
  - Mobile y tablet (`<1024px`): botón `Registrarse` (no logueado) + menú desplegable accesible (`Escape`, sin duplicar `Registrarse`) con **Cartelera**, **Bandas y proyectos** y acceso a sesión/panel.
- **Franja de 4 pilares en Home (`#como-funciona`):** integrada debajo de la barra de búsqueda dentro de la misma composición del Hero, sin bordes horizontales que fragmenten la página, dividida únicamente por filetes verticales `1px solid border-subtle` (**sin tarjetas individuales**), con los cuatro pilares (*Encontrá recitales*, *Conectá con bandas*, *Organizá eventos*, *Construí reputación*) e íconos lineales de `lucide-react` (`30px`).
- **Footer (dos variantes en un único componente `Footer.tsx`):**
  - **Editorial integrado (`variant="editorial"` — exclusivo de Home `/`):** un único `<footer>` sobre `.home-editorial-surface` (`88rem`) con `editorial-edge.webp` periférico (`xl+`). Columna izquierda: kicker regional, titular `LA ESCENA ESTÁ VIVA.` / `HACÉ QUE SUENE.` (`Barlow Condensed 800 Italic` + `paper-red.webp`), descripción breve y CTA `Sumate al pogo →` (`/auth/register`, adaptado a `Ir a mi panel →` si hay sesión). Columna derecha centrada verticalmente: `Explorar` (`Cartelera`, `Bandas y proyectos`) y `Cuenta` (`Ingresar`, `Registrarse` sin sesión). Franja inferior compacta con logo, wordmark `ARMA TU POGO`, `Rosario, Argentina` y copyright en `subtle-foreground` (**6.51:1**).
  - **Minimalista (`variant="compact"` — páginas de exploración `/events`, `/projects`, detalles `/events/[id]`, `/projects/[id]` y superficies operativas):** una única fila horizontal en desktop (`py-6`, marca a la izquierda y `Rosario, Argentina · © {year} Arma tu pogo. Todos los derechos reservados.` a la derecha; centrados y apilados en mobile) sobre fondo `canvas` (`#0D0D0C`) con borde superior sutil `border-border-subtle/80`, sin titulares promocionales, columnas de enlaces ni texturas ornamentales. Se alinea a `.atp-editorial-container` (`container="editorial"`) en páginas públicas y a `.atp-container` (`container="default"`) en dashboards/error/not-found. Las pantallas de autenticación (`/auth/*`) conservan su propio cierre regional editorial.

### Botones y Enlaces
- **Carácter:** directos, firmes y con jerarquía inequívoca (máximo 1 botón primario por bloque o modal).
- **Forma y tamaño:** `rounded.sm` (`4px`), **altura mínima** (`min-height: 44px` en mobile y `min-height: 40px` en desktop — **nunca `height` fija** para permitir escalado de texto al 200% y contenido multilínea sin recortes), tipografía `Geist` `600` (`14px`).
- **Variantes:**
  - `Primary`: fondo `primary-action` (`#B5121A`), texto `foreground` (`#F4EFE6`), hover `#9A0F16`, active `#820C12`.
  - `Secondary`: fondo `surface-elevated` (`#222221`), borde `1px solid border-control` (`#7D7A74`), texto `foreground`, hover `surface-hover`.
  - `Ghost`: fondo transparente, texto `muted-foreground`, hover `surface-hover` + `foreground`.
  - `Danger (Destructivo)`: `danger-bg` (`#2D0E12`) + borde `danger-border` (`#7F1D24`) + texto `danger-text` (`#FF6B70`) para diferenciarlo visualmente del botón primario positivo. Solo en la confirmación final irreversible puede elevarse a rojo sólido con advertencia explícita.
- **Foco y carga:** `outline: 2px solid focus-ring` (`#FF5C61`) con `outline-offset: 2px`; estado de envío con `aria-busy="true"`, deshabilitado y verbo en gerundio (`Guardando...`, `Enviando...`).
- **Enlaces textuales:** tinta `signal-red` (`#FF5C61`) con subrayado en hover/focus, o `foreground` con flecha `→` en navegación editorial. En mobile, los links de acción aislados (ej. `Ver perfil público` en line-up) llevan estilo `Secondary` compacto o alineación izquierda explícita, nunca texto centrado suelto.

### Inputs, Selects y Formularios
- **Carácter:** operativos, nítidos y predecibles.
- **Anatomía:** fondo `surface` (`#171716`), borde `1px solid border-control` (`#7D7A74`), `rounded.sm` (`4px`), **altura mínima `min-height: 44px`** (nunca fija), texto `foreground` en `Geist` `14px`, placeholder en `subtle-foreground` (`#98958F`).
- **Labels:** `Geist` `600` `12px` uppercase (`letter-spacing: 0.06em`) en `muted-foreground` (`#A5A29C`) o `foreground` — **no** en rojo `#ED1C24`.
- **Focus:** fallback global `:focus-visible` declarado dentro de `@layer base` para evitar conflictos de cascada en Tailwind v4; `.atp-field:focus-visible` utiliza un único focus ring fino y nítido (`border-color: focus-ring` + `box-shadow: 0 0 0 1px focus-ring`, `outline: none`, sin doble contorno).
- **Error:** diferenciación inequívoca respecto del foco mediante `[aria-invalid="true"]` con borde `danger-text` (`#FF6B70`), superficie tintada `color-mix(in srgb, danger-bg 55%, surface)` y mensaje inline debajo en `danger-text` (`12px`–`13px`) acompañado por ícono `AlertCircle`, conectado por `aria-describedby`.
- **Formulario de creación y edición de proyectos musicales (`CreateProjectModal`, consolidado en Fase 5C.2):** organiza el contenido en 4 grupos claros (*Identidad artística*, *Imagen del proyecto*, *Condiciones de contratación*, *Música y redes*), presentado en modal `xl` en desktop y `mobileFullscreen` (`100dvh` con `safe-area` en footer) en `<sm` con scrollbar oscura discreta (`.atp-modal-scroll`), botones con ícono alineados mediante `leftIcon`, `ImageUploadField` accesible (`sr-only` + disparador `atp-button-secondary` + vista previa cuadrada con `project-placeholder.webp`), preservación estricta de `cacheAproximado` opcional (`parseOptionalCacheInput`: `null` nunca se convierte en `0`), aclaración de privacidad del caché y compatibilidad RHF/Zod.
- **Radios y Checkboxes:** `color-scheme: dark`, `accent-color: #B5121A`, borde `border-control` en estado sin marcar y área clickeable con `min-height: 44px` en tarjetas de selección (el selector de rol en Registro aclara que el rol elegido no se modifica luego).
- **Copy y feedback:** placeholders reales de **Rosario y Gran Rosario** (ej. `"Ej: Noche de Rock en Pichincha"`, `"Ej: Floyd / Centro Cultural Güemes"`, `"Rosario"`). Prohibido `window.alert()`; todo aviso se muestra con banner inline (`role="status"` / `role="alert"`). Al crear evento, indicar sin jerga técnica que el flyer se carga desde `Editar evento` una vez publicada la fecha.

### Tarjetas de Eventos y Proyectos Musicales
- **Arquitectura compartida de `EventCard` (una sola fuente de verdad de datos, lógica y tokens):**
  - Todas las variantes editoriales comparten tipografía (`Geist Mono` 24h en `signal-red` para fecha/hora, `Bebas Neue` para título, `Geist` para sala/dirección/ciudad), chip informativo de entrada en papel claro (`#F4EFE6` / `#0D0D0C`, `<span>` no clickeable, **jamás `<button disabled>`**), acceso visible al modal de bandas (`Ver bandas (N)`), acción real `Ver recital →` hacia `/events/[id]`, conservación íntegra del flyer original (`max-h-full max-w-full object-contain` sobre `#0F0F0E` para verticales y horizontales sin recorte ni deformación) y placeholder editorial de marca (`calendario-256.webp` + fecha + *Flyer próximamente*) cuando falta imagen.
  - **Variante destacada de evento único (`editorial-featured`, Home con 1 evento):** tarjeta equilibrada (`max-width: 40rem`) con flyer `4:5` de `13rem` (`208px`) a la izquierda y ficha compacta de flujo natural a la derecha, sin vacíos artificiales.
  - **Variante muro de afiches (`editorial-poster`, Home con 2+ eventos):** afiche `4:5` protagonista arriba con mínima decoración de contenedores e información compacta, chip de precio y CTA `Ver recital →` debajo.
  - **Variante vertical `4:5` (`/events` — pública y vista músico `MusicianEventCard`):** flyer `4:5` arriba y bloque de metadatos abajo; en vista músico incorpora estado de convocatoria, caché ofrecido en `Geist Mono`, cupos y CTA `Postular mi banda`.
- **Tarjeta de Proyecto Musical (`ProjectCard`):**
  - **Variante editorial pública (`variant="editorial"` en `/projects`):**
    - **Desktop (`sm+`):** composición vertical con área visual cuadrada `1:1` arriba y ficha editorial limpia abajo sin contenedores innecesarios, con acciones inferiores alineadas entre tarjetas (`sm:mt-auto`).
    - **Mobile (`<640px`):** composición horizontal compacta (`grid-cols-[32%_minmax(0,1fr)]`) con imagen cuadrada `1:1` a la izquierda, datos editoriales a la derecha, altura adaptable y separador inferior discreto (`border-b border-border-subtle/70`), reutilizando el mismo componente y datos.
    - **Tratamiento visual `1:1` (`ProjectImage` / `EditorialProjectVisual`, consolidado en Fase 5C.2.2):** componente resiliente compartido (`components/projects/ProjectImage.tsx`) con validación `normalizeRenderableImageSrc` y configuración segura `images.remotePatterns` en `next.config.ts` (`lib/image-url.ts`, acotada a `NEXT_PUBLIC_SUPABASE_URL` y Supabase Local `127.0.0.1:54321` / `localhost:54321`, sin comodines globales de hostname). Las fotografías y logos reales se preservan íntegros (`object-contain` en tarjetas/perfiles o `object-cover` en miniaturas `44×44` del dashboard); ante ausencia, URL inválida, error `onError` o fallo 404 previo a la hidratación (`complete && naturalWidth === 0`), decae automáticamente a `public/branding/editorial/project-placeholder.webp` sin derribar la vista.
    - **Jerarquía de datos y semántica unificada de caché (`formatProjectCacheArs` / `lib/decimal.ts`):** género musical como kicker editorial (`signal-red`, `atp-mono`) junto a la ciudad (`MapPin`), nombre del proyecto en `Bebas Neue`, descripción opcional (omitida si falta, sin textos ficticios), caché de referencia en `Geist Mono` visible **únicamente** para organizadores autenticados y propietarios del proyecto (filtrado server-side, nunca expuesto a visitantes ni a otros músicos) preservando estrictamente la distinción entre `null` (`Sin definir` / `Caché a convenir`), `0` (`$0`) y valores positivos en ARS, y `Ver perfil →` como acción secundaria (`atp-button-secondary`, `min-h-10`). Toda respuesta Server → Client de proyectos serializa explícitamente `Prisma.Decimal` a `number | null` mediante `serializeDecimalToNumber` (sin `any` ni `JSON.parse(JSON.stringify())`).
  - **Variante operativa (`variant="dashboard"`, consolidado en Fase 5C.2):** ficha horizontal compacta (`surface`, `border-subtle`, imagen cuadrada `ProjectImage` a la izquierda, nombre en `Bebas Neue`, género en `Geist`, estado mediante `StatusBadge` `Activo`/`Inactivo` y caché orientativo en `Geist Mono` alineado en base). Prioriza `Editar proyecto` (`atp-button-secondary` con `Pencil`) como acción de gestión y muestra `Ver perfil público` (`ExternalLink`, estilo secundario discreto) únicamente cuando `estaActivo === true` (los proyectos inactivos muestran el indicador no interactivo `Perfil público no visible`). En `<380px` reubica el estado debajo del género y apila las acciones a ancho completo (`min-h-11`).

### Badges y Estados
- **Carácter:** un único componente `StatusBadge`, forma rectangular `rounded.sm` (`4px`), borde `1px`, tipografía `Geist` `600` `12px`, sin `rounded-full`.
- **Mapeo normativo (siempre con texto explícito, nunca solo color):**
  - `PUBLICADO` / `ACORDADO` / `ACEPTADA` / `COMPLETADO` / `Activo`: **Success** (`#4ADE80` sobre `#0D2818`, borde `#1E5631`).
  - `NEGOCIANDO` / `PROPUESTA`: **Info** (`#7DD3FC` sobre `#0C2233`, borde `#1D4E73`).
  - `PENDIENTE`: **Warning** (`#FBBF24` sobre `#2B1F07`, borde `#78530E`).
  - `CANCELADO` / `RECHAZADA` / `Evento cancelado`: **Danger** (`#FF6B70` sobre `#2D0E12`, borde `#7F1D24`).
  - `CANCELADA` / `CONTRAOFERTADA` / `Finalizado` (histórico) / `Inactivo`: **Neutral** (`muted-foreground` sobre `surface-elevated`, borde `border-subtle`).

### Tablas y Listados (Registro Backstage)
- **Carácter:** escaneo instantáneo, sin cajas anidadas, alta densidad legible.
- **Estructura:** contenedor único `surface` con borde `1px solid border-subtle` y `rounded.md`, cabecera en `surface-elevated` con labels en `Geist` `12px` uppercase (`subtle-foreground`), filas separadas por `1px solid border-subtle`, hover sutil en `surface-hover`.
- **Datos:** `Geist` `14px` para nombres y lugares; `Geist Mono` `tabular-nums` para fechas, horarios, cupos y montos.
- **Responsive (`<1024px`):** cada fila colapsa a un bloque limpio con pares etiqueta/valor alineados a la izquierda.
- **Negociación (`NegotiationCard`):** renderizada sin triple anidamiento (panel integrado o drawer en desktop). El historial de ofertas y cualquier mejora de UX se construyen **estrictamente sobre los datos ya disponibles, permisos y reglas de negocio vigentes** (`docs/spec.md`); si alguna mejora requiriera modificar contratos, queries o backend, deberá reportarse para aprobación previa antes de implementarla.

### Tabs
- **Estilo:** barra horizontal con borde inferior `1px solid border-subtle`. Tab activo en `foreground` + borde inferior `2px solid signal-red`; inactivo en `muted-foreground` (**7.05:1**). Contadores en `Geist Mono`.
- **Responsive y teclado:** en mobile (`390px`), scroll horizontal limpio (`overflow-x-auto whitespace-nowrap`) en lugar de comprimir 5 tabs en 2 columnas. Soporte de teclado `ArrowLeft` / `ArrowRight` / `Home` / `End` según WAI-ARIA Tabs.

### Modales y Paneles Laterales
- **Primitiva única accesible:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus trap, bloqueo de scroll en `body`, retorno de foco al disparador y botón cerrar `×` con área mínima `44×44px`.
- **Seguridad al cerrar (anti-pérdida de datos y operaciones críticas):**
  - Mientras haya una mutación/envío en curso (`isLoading` / `isPending`), **bloquear el cierre** por `Escape`, click en backdrop y botón cerrar para no interrumpir operaciones críticas ni dejar estados ambiguos.
  - En formularios con cambios sin guardar (`isDirty`), **deshabilitar el cierre accidental por click en backdrop** o solicitar confirmación breve antes de descartar cambios.
  - En modales de solo lectura (ej. `EventLineupModal`), `Escape` y click en backdrop cierran de inmediato.
  - Todo error de validación del modal se muestra **dentro del propio modal** (nunca detrás del backdrop).
- **Panel lateral (Drawer):** recomendado en desktop (`width: min(100%, 34rem)`) para revisar postulaciones y operar negociaciones sin desplazar toda la tabla.

### Notificaciones (`NotificationBell`)
- **Estilo:** `surface-elevated`, borde `1px solid border-subtle`, `rounded.md`, sombra Popover.
- **Indicador no leído:** punto `8px` en `brand-red` + título en peso `600`.
- **Responsive y errores:** en mobile (`390px`), ancho `min(calc(100vw - 2rem), 24rem)` sin desborde; `Escape` cierra y devuelve foco a la campana; si falla la carga muestra estado de error recuperable con `Reintentar`.

### Valoraciones (`RockStarRating` — Sistema Rock Star)
- **Único sistema oficial de puntuación:** la estrella vectorial **Rock Star** (`public/branding/editorial/rating-star.svg`, referencia `rating-star.png`) reemplaza definitivamente a las manos rockeras como unidad de puntuación en toda la plataforma (perfiles públicos, encabezados, historial de reseñas, modales de valoración y dashboards de músicos y organizadores). No mantener sistemas paralelos ni sustituir por emojis o estrellas genéricas.
- **Componentes reutilizables:**
  - `RockStarIcon`: estrella SVG de 5 puntas en crema (`#F4EFE6`), contorno negro carbón (`#0D0D0C`), relieve desplazado rojo (`#ED1C24`) y rayo central negro. Soporta estado activo (`fillRatio = 1`), inactivo (`fillRatio = 0`, contorno neutro `#7D7A74` sin relleno protagonista) y parcialmente activo (`0 < fillRatio < 1` con `clipPath` proporcional para promedios decimales como `3,5` o `4,7`). Legible de `16px` a `40px`.
  - `RockStarRating`: variantes `compact` (1 estrella + promedio `es-AR`) y `scale` (5 estrellas con soporte decimal real), diferenciando explícitamente ausencia de valoraciones (`Sin valoraciones`) de una puntuación baja.
  - `RockStarRatingSelector`: selector interactivo de enteros `1..5` (`34px` visual dentro de área táctil mínima `44 × 44 px`), navegación por teclado (`ArrowLeft/Right/Up/Down`, `Home`, `End`), estados `hover`, `focus-visible`, `selected` y `disabled`, y etiquetas orientativas (`Muy mala`, `Mala`, `Regular`, `Muy buena`, `Excelente`) anunciadas con `aria-live="polite"`.
- **Recurso de marca conservado:** la ilustración serigráfica original de la mano rockera (`valoracion-256.webp` vía `RockHandIcon`) se conserva exclusivamente como recurso visual de marca para estados vacíos de valoraciones o confirmaciones, nunca como unidad de puntuación.
- **Accesibilidad:** toda puntuación incluye `aria-label` descriptivo y representación textual explícita (`es-AR`), sin depender únicamente de iconografía ni color, respetando `prefers-reduced-motion`.

### Estados Vacíos, Loading, Error y Not Found
- **Empty States:** `surface` con borde `1px dashed border-subtle`, título en `Bebas Neue`, explicación en `Geist` (`muted-foreground`) y 1 CTA claro. Usar exclusivamente las ilustraciones serigráficas propias (`calendario-256.webp`, `contrato-256.webp`, `postulaciones-256.webp`, `valoracion-256.webp`) o íconos de `lucide-react` — **nunca emojis Unicode (`🎸`, `🤝`)**.
- **Loading (`loading.tsx` e inline):** esqueletos planos (`surface` → `surface-elevated`, respetando `prefers-reduced-motion`) que reflejen la silueta real de cartelera, detalle o tabla.
- **Error (`error.tsx`) y Not Found (`not-found.tsx`):** páginas integradas al layout (`Navbar` + `Footer`), titular editorial en voseo, explicación sin datos sensibles y salida directa a Cartelera (`/`) o `Reintentar`.

### Iconografía
- **Familia aprobada:** `lucide-react` (instalación diferida a la fase de implementación siguiendo `AGENTS.md` §6).
- **Estilo:** trazo uniforme `strokeWidth={1.75}`, `currentColor`, `aria-hidden="true"` cuando acompaña texto, en tamaños `16px` (inline/botones), `20px` (inputs/nav) y `24px` (franja de 4 pilares). Prohibido mezclar emojis del sistema.

### Fotografía e Ilustraciones
- **Logo original (`public/branding/arma-tu-pogo-logo.png` / `.optimized.webp`):** intocable en proporciones, colores y trazo. Nunca distorsionarlo ni aplicarlo como marca de agua borrosa.
- **Fotografía del Hero de Home (`public/branding/home-hero.optimized.webp`):** fotografía atmosférica provisional aprobada (`1672×941`, WebP de alta calidad) con guitarrista y luces rojas a la derecha y transición oscura a la izquierda; estructurada con `alt=""` y `aria-hidden="true"` (sin presentarla como fotografía documental de un recital real) y **fácilmente reemplazable** por una futura fotografía real autorizada de la escena local sustituyendo únicamente ese archivo. **Prohibido** descargar imágenes sin licencia o recortar el mockup de referencia.
- **Flyers de eventos cargados por usuarios:** respetar relación `4:5` sin recortar información clave (`object-contain` sobre fondo oscuro limpio sin pillarboxes grises disonantes).
- **Ilustraciones serigráficas (`public/branding/*-256.webp`):** reservadas para empty states, hitos de confirmación y reputación.

### Responsive y Accesibilidad (Invariantes a verificar en implementación)
- `0` overflow horizontal en `390px`, `768px`, `1024px` y `1440px`.
- Objetivos táctiles mínimos `44×44px` en mobile y alturas mínimas (no fijas) en botones e inputs para soportar escalado de texto al 200%.
- Navegación completa por teclado (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, flechas en `tablist`) con `focus-visible` en `focus-ring` (`#FF5C61`).
- Todo el producto en **español de Argentina con voseo consistente** (`Descubrí`, `Probá`, `Seleccioná`, `Ingresá`, `Registrate`, `Confirmás`).
- El cumplimiento integral de WCAG 2.1 AA se declarará únicamente tras auditoría visual, de contraste renderizado y de teclado sobre la implementación real.

---

## Do's and Don'ts

### Do:
- **Do** usar `#B5121A` (`primary-action`) para botones primarios, `#FF5C61` (`signal-red`) para señales textuales/foco sobre oscuro y `#7D7A74` (`border-control`) para bordes de controles interactivos.
- **Do** usar `Geist` en todo texto operativo y `Geist Mono` (`tabular-nums`) para precios, cachés, cupos y horarios 24h (`17:00 hs`).
- **Do** usar alturas mínimas (`min-height`) en botones e inputs para permitir escalado de texto y contenido sin recortes.
- **Do** aplicar variante horizontal de `EventCard` en Home y variante vertical `4:5` en `/events` (compartiendo lógica, datos y tokens), siempre con el precio de entrada como chip informativo en papel claro (`#F4EFE6` / `#0D0D0C`).
- **Do** proteger formularios con cambios sin guardar y operaciones en curso frente al cierre accidental de modales.
- **Do** conservar el logo original, los flyers reales sin recortar datos, `lucide-react` como familia iconográfica y el español argentino con voseo (con ejemplos de Rosario y Gran Rosario).

### Don't:
- **Don't** usar `Barlow Condensed` como tipografía de cuerpo, inputs o tablas operativas.
- **Don't** colocar texturas, papel rasgado o blur (`filter: blur()`) detrás de dashboards, tablas, formularios o listas operativas.
- **Don't** recortar la captura del mockup de referencia ni descargar imágenes sin licencia para el fondo del Hero.
- **Don't** usar `bg-slate-950`, `#737373` ni `#525252` para texto legible sobre fondos oscuros, ni `#ED1C24` en texto normal o botones chicos.
- **Don't** mostrar dos botones rojos primarios juntos (`Mi Panel` + `Cerrar sesión`), ni `<button disabled>` para el precio de entrada, ni `rounded-full` en `StatusBadge`, ni `window.alert()`, ni emojis (`🎸`, `🤝`).
- **Don't** incorporar los eventos ficticios del mockup, ni inventar estadísticas, testimonios, pasarelas de pago ni cambios de backend sin aprobación previa.
