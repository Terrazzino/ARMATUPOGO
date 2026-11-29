# Auditoría Integral de UI/UX — Arma tu pogo (Fase 1)

> **Estado:** Diagnóstico previo al rediseño (solo análisis; sin cambios de código, estilos ni `DESIGN.md`).  
> **Rama:** `feature/ui-redesign` (base: commit `770bd41`).  
> **Fuentes de verdad:** `PRODUCT.md`, `docs/spec.md`, `AGENTS.md`.  
> **Marco metodológico:** Skill Impeccable v4.11.0 (`reference/critique.md`, `reference/critique-rubric.md`, `reference/audit.md`).

---

## 1. Resumen ejecutivo

Arma tu pogo cuenta con una base funcional sólida y bien alineada con `docs/spec.md` (roles diferenciados, flujo de postulación/negociación/acuerdo/valoración, validaciones Zod y una familia de ilustraciones propias con potencial real). Sin embargo, su interfaz actual refleja una **migración visual a mitad de camino** y decisiones aisladas por pantalla que debilitan tanto la identidad rockera auténtica como la usabilidad operativa.

### Veredicto de especificidad de diseño
**Parcialmente autoral en intención, genérica e inconsistente en ejecución.**  
El logo (`public/branding/arma-tu-pogo-logo.png`), el set de ilustraciones serigráficas (`calendario`, `contrato`, `postulaciones`, `valoracion`) y la estructura de cartelera en formato afiche 4:5 demuestran una intención clara de pertenecer a la escena musical. Sin embargo, al navegar hacia formularios, barras de navegación, tablas de gestión, badges y modales, la interfaz decae hacia un **modo oscuro genérico de Tailwind (`neutral-900`/`950` + `red-600`)** con convenciones inconsistentes entre páginas.

### Indicadores de salud (orientativos, basados en auditoría de código + inspección de assets)

| Dimensión (Impeccable Audit) | Puntaje | Diagnóstico clave |
|---|---:|---|
| 1. Accesibilidad (A11y) | **2 / 4** | Contraste insuficiente generalizado (`neutral-500`/`600` y texto pequeño sobre `#ed1c24`); 5 de 6 modales sin `Escape` ni focus trap. |
| 2. Rendimiento visual | **2 / 4** | `filter: blur(4px)` a pantalla completa en `.home-events-board::before`, cadena de 7 filtros CSS en `.home-hero-mark`, imágenes de flyers con `<img>` sin optimización de tamaño. |
| 3. Theming y tokens | **1 / 4** | Sistema `.atp-*` coexiste con `.home-*` y cientos de clases Tailwind hardcodeadas (`bg-slate-950`, `bg-black`, `bg-neutral-950`, radios mezclados). |
| 4. Diseño responsive | **2 / 4** | Funciona sin quiebres graves, pero la grilla de cartelera desperdicia espacio en 1440px, varios controles táctiles miden <44px y los tabs/tablas se comprimen en 390px. |
| 5. Integridad de implementación | **2 / 4** | Dos lenguajes visuales paralelos, mezcla de tuteo/voseo, placeholders de CABA en lugar de Rosario, componentes duplicados y emojis mezclados con ilustraciones propias. |
| **Total Audit** | **9 / 20** | **Poor — requiere consolidación de sistema visual y correcciones de usabilidad/A11y antes de escalar.** |

### Heurísticas de Nielsen (orientativas, basadas en código)

| # | Heurística | Puntaje (0–4) | Hallazgo principal |
|---|---|---:|---|
| 1 | Visibilidad del estado del sistema | 2 | Existen badges y mensajes inline, pero faltan `loading.tsx`, `error.tsx`, `not-found.tsx` y el historial de ofertas en negociación está oculto. |
| 2 | Correspondencia sistema / mundo real | 2 | Mezcla constante de voseo y tuteo; placeholders porteños (CABA/Palermo) en vez de Rosario; mensaje técnico en campo de flyer bloqueado. |
| 3 | Control y libertad del usuario | 1 | La mayoría de los modales no cierran con `Escape` ni click en backdrop; sin navegación directa a Bandas desde el header público. |
| 4 | Consistencia y estándares | 1 | Dos sistemas de botones, dos estilos de badges, cuatro radios distintos, `LogoutButton` rojo primario al lado de `Mi Panel`. |
| 5 | Prevención de errores | 3 | Buenas guardas de negocio (bloqueo de fechas con contratos activos, confirmaciones de cancelación, validaciones Zod). |
| 6 | Reconocimiento antes que recuerdo | 2 | Tabs con contadores claros, pero el historial de contraofertas no se muestra y el CTA de entrada deshabilitado confunde. |
| 7 | Flexibilidad y eficiencia | 2 | Flujos razonables para MVP, pero las tablas de gestión exigen demasiados clics para revisar postulaciones y negociar. |
| 8 | Diseño estético y minimalista | 2 | Ruido visual por blur de textura, repetición de datos en páginas de detalle y tipografía condensada en cuerpo de texto denso. |
| 9 | Recuperación ante errores | 2 | Formularios preservan datos y muestran errores claros, pero `NotificationBell` silencia fallos y `CreateEventModal` usa `window.alert()`. |
| 10 | Ayuda y documentación | 2 | Textos de ayuda útiles en campos clave, pero sin guía contextual de cómo funciona el flujo postulación → negociación → acuerdo. |
| **Total Nielsen** | | **19 / 40** | **Poor / Borderline Acceptable (47.5%).** |

### Top 5 hallazgos prioritarios
1. **[P0] Modales sin accesibilidad de teclado ni escape consistente** (5 de 6 modales carecen de `Escape`, focus trap y scroll lock).
2. **[P0] Fallas sistemáticas de contraste WCAG AA** (`text-neutral-500`/`600`, `.atp-label` rojo de 12px sobre `#141414` y texto chico sobre `#ed1c24`).
3. **[P0] Ausencia de pantallas de estado de Next.js (`loading.tsx`, `error.tsx`, `not-found.tsx`)**.
4. **[P1] Fractura del sistema visual + uso de `Barlow Condensed` como fuente de cuerpo en áreas operativas**.
5. **[P1] Desalineación de UX, lenguaje y mercado** (navegación pública incompleta, botón de entrada deshabilitado que parece roto, `LogoutButton` compitiendo con `Mi Panel`, mezcla de tuteo/voseo y placeholders de CABA).

---

## 2. Metodología y alcance real de la inspección

### Procedimiento seguido
1. Revisión de `PRODUCT.md`, `docs/spec.md` y `AGENTS.md`.
2. Lectura íntegra de las guías de Impeccable: `.agent/skills/impeccable/reference/critique.md`, `critique-rubric.md` y `audit.md`.
3. Inspección exhaustiva del código de estilos globales (`app/globals.css`), layout raíz (`app/layout.tsx`), todas las rutas de `app/` y todos los componentes de `components/`.
4. Inspección visual directa de todos los recursos gráficos en `public/branding/`.

### Limitaciones del entorno (documentadas con transparencia)
- **Motor CLI de Impeccable (`impeccable context` / `impeccable detect`):** no pudo ejecutarse porque el binario `engine 0.1.30` no está instalado en `C:\Users\ulipv\.impeccable\bin\0.1.30` y el entorno de ejecución no tiene red ni permiso de escritura en esa ruta. Siguiendo la regla de fallback de `SKILL.md`, se aplicaron manualmente las rúbricas y criterios de `critique.md`, `critique-rubric.md` y `audit.md`.
- **Inspección en navegador vivo (1440px, 768px, 390px) y capturas de pantalla:** no fue posible levantar el servidor local (`npm run dev`) porque el repositorio local no tiene `node_modules` instalado ni archivos de entorno (`.env`, `.env.local`, `.env.e2e` ausentes; solo existen `.env.example` y `.env.e2e.example`), y las restricciones de Fase 1 prohíben instalar dependencias o modificar configuraciones.
- **Separación de fuentes de evidencia:**
  - **Observado visualmente de forma directa:** activos gráficos de marca en `public/branding/` (`arma-tu-pogo-logo.png`, `calendario-256.webp`, `contrato-256.webp`, `postulaciones-256.webp`, `valoracion-256.webp`, `armatu-pogo-black-amp-mesh.optimized.webp`).
  - **Auditado mediante lectura de código:** todas las rutas, layouts, CSS, breakpoints, estados, atributos ARIA y flujos interactivos.
  - **Pendiente de verificación en navegador real:** renderizado real de fuentes web, métricas de scroll/overflow en viewports 1440/768/390 con datos reales, foco visual efectivo y pruebas con lector de pantalla. Las puntuaciones por pantalla son **orientativas basadas en código** y deberán revalidarse en navegador cuando el entorno local esté levantado.

---

## 3. Inventario del sistema visual actual

### 3.1. Qué forma parte de un sistema coherente vs. decisiones aisladas

| Aspecto | Sistema coherente (`.atp-*` en `app/globals.css`) | Decisiones aisladas / deriva detectada |
|---|---|---|
| **Variables CSS y colores** | `:root` define `--background: #090909`, `--foreground: #f7f4ee`, `--surface: #141414`, `--surface-raised: #1c1c1c`, `--border: #303030`, `--border-strong: #404040`, `--muted: #aaa6a0`, `--muted-subtle: #737373`, `--brand: #ed1c24`, `--brand-dark: #b5121a`, `--focus-ring: #ff4d54`. | Casi ningún componente usa los tokens (`bg-surface`, `text-muted`, `border-line`). Predominan clases Tailwind hardcodeadas: `bg-slate-950` (`app/page.tsx:61`), `bg-black`, `bg-neutral-950`, `bg-neutral-900`, `bg-neutral-800`, `text-neutral-400/500/600`, `bg-red-600`, `text-red-400`. |
| **Tipografías** | `app/layout.tsx` carga 4 familias: `Bebas Neue` (`--font-display`), `Barlow Condensed` (`--font-body`), `Geist` (`--font-sans`) y `Geist Mono` (`--font-mono`). | `body` asigna `Geist`, pero `.atp-page` y `.home-typography` lo pisan con `Barlow Condensed` incluso en formularios, tablas y dashboards. `Geist` y `Geist Mono` quedan prácticamente sin uso deliberado. |
| **Radios de borde** | `--radius-control: 0.375rem` (6px) y `--radius-panel: 0.5rem` (8px) en `.atp-button`, `.atp-field`, `.atp-card`, `.atp-panel`, `.atp-modal`. | Esquinas rectas `0px` en Home (`app/page.tsx`), `EventCard`, `MusicianEventCard`, `EventLineupModal`, tablas de dashboards y badges de estado de evento; `rounded-md` en `Navbar`; `rounded-lg` en `LogoutButton` público y `NotificationBell`; `rounded-full` en `StatusBadge`. |
| **Sombras y elevación** | Uso contenido en general (superficies separadas por borde `1px`), sombra marcada solo en `.atp-modal`. | Sombras ad-hoc dispersas: `shadow-lg shadow-black/30` en `Navbar`, `shadow-2xl shadow-black/40` en `AuthShell`, `shadow-xl shadow-black/50` en `NotificationBell`, `shadow-lg` en badge de fecha de `EventCard`. |
| **Botones** | `.atp-button` + variantes `-primary`, `-secondary`, `-danger`, `-ghost` con `min-h: 2.75rem` (mobile) / `2.625rem` (desktop). | Varios componentes sobreescriben altura a `min-h-9` (36px), o escriben botones desde cero (`app/page.tsx`, `EventCard`, `EventLineupModal`, `Navbar`, `LogoutButton` público). Además `.atp-button-primary` y `.atp-button-danger` son visualmente idénticos (`background: var(--brand)`). |
| **Badges de estado** | `StatusBadge.tsx` centraliza estados de negocio en cápsulas `rounded-full`. | `MusicianEventCard.tsx:112`, `EventDetailPage` (`app/events/[id]/page.tsx:126`), `EventParticipationPanel.tsx:64` y `OrganizerEventsList.tsx:205` renderizan badges rectangulares propios fuera de `StatusBadge`. |
| **Iconografía y gráficos** | Set serigráfico coherente en `public/branding/`: logo (púa + mano rockera + rayos), `calendario-256.webp`, `contrato-256.webp`, `postulaciones-256.webp`, `valoracion-256.webp`. | Mezclado con emojis Unicode (`🎸` en `app/dashboard/musician/page.tsx:63`, `🤝` en `NegotiationCard.tsx:176`), flechas/símbolos tipográficos (`✓`, `⇄`, `✕`, `×`, `→`, `←`, `●`, `○`) y un SVG Heroicon solitario en `NotificationBell.tsx`. |
| **Animaciones y transiciones** | Transiciones sobrias de 160ms en bordes/fondos y respeto a `prefers-reduced-motion` en scroll suave y `RockHandRatingSelector`. | `EventCard` y `MusicianEventCard` usan `duration-500 group-hover:scale-[1.015]` sin `motion-reduce:transition-none`. No hay sistema de motion definido. |
| **Layouts y contenedores** | `.atp-container` (`min(100%, 76rem)` + `clamp(1rem, 3vw, 2rem)`). | `Navbar`, `Footer` y `app/page.tsx` usan `max-w-7xl` (`80rem`) en lugar de `.atp-container` (`76rem`), generando un desalineado lateral de `4rem` entre header/home y el resto de las páginas. |

### 3.2. Auditoría de contraste (WCAG 2.1 AA: ≥4.5:1 texto normal, ≥3:1 texto grande)

| Combinación | Uso real en código | Ratio aprox. | Resultado WCAG AA |
|---|---|---:|---|
| `#f7f4ee` sobre `#090909` | Texto principal sobre fondo | ~18.1:1 | Pasa (AAA) |
| `#aaa6a0` (`--muted`) sobre `#141414` | Texto secundario teórico (poco usado) | ~7.6:1 | Pasa (AAA) |
| `#737373` (`neutral-500` / `--muted-subtle`) sobre `#141414` | Subtítulos, tabs inactivos, labels de tabla, descripciones | **~3.88:1** | **Falla** (texto normal) |
| `#737373` sobre `#1c1c1c` (`--surface-raised`) | Placeholders en `.atp-field` | **~3.59:1** | **Falla** |
| `#525252` (`neutral-600`) sobre `#0a0a0a` / `#171717` | Copyright footer, "Sin imagen del proyecto", paginación deshabilitada | **~2.30:1** | **Falla grave** |
| `#ed1c24` (`--brand`) sobre `#141414` | `.atp-kicker` y `.atp-label` a `0.75rem` (12px) | **~4.26:1** | **Falla** (texto normal <18.66px) |
| `#f7f4ee` sobre `#ed1c24` / `#dc2626` | `.atp-button-primary` en `text-xs` / `text-sm` | **~3.95:1** | **Falla** (texto normal) |

---

## 4. Fortalezas que debemos conservar

1. **Identidad gráfica base con personalidad real:** el logo en forma de púa y las 4 ilustraciones serigráficas (`calendario`, `contrato`, `postulaciones`, `valoracion`) tienen trazo, paleta (`#090909` + crema `#F7F4EE` + rojo `#ED1C24`) y carácter rockero auténtico sin caer en renders 3D ni neones.
2. **Arquitectura de cartelera orientada a afiches:** el formato `aspect-[4/5]` en `EventCard` y `MusicianEventCard` honra el formato real de los flyers de recitales independientes (posteos/historias/afiches verticales).
3. **Semántica y foco en accesibilidad en varias piezas:** `EventLineupModal` tiene focus trap completo, retorno de foco y cierre con `Escape`; `LoginForm` y `RegisterForm` implementan `aria-invalid`, `aria-describedby` y `role="alert"`/`role="status"`; los tabs usan `role="tablist"`, `role="tab"`, `aria-selected` y `aria-controls`; las valoraciones `RockHandScale` y `RockHandScore` exponen `aria-label` descriptivos.
4. **Cobertura funcional fiel a `docs/spec.md`:** estados claros del dominio (postulación vs. contratación vs. oferta), confirmación explícita antes de cancelar eventos/postulaciones/acuerdos, bloqueo de edición de fechas cuando existen contratos activos y estados vacíos con mensajes específicos por pestaña.
5. **Ausencia de excesos típicos de "AI slop" decorativo:** no hay glassmorphism abusivo, ni blobs violetas/cian, ni animaciones gratuitas de rebote, ni métricas inventadas.

---

## 5. Problemas visuales, detección de estética genérica de IA y UX

### 5.1. Detección de estética genérica de IA (evaluación con criterio)

| Patrón investigado | ¿Presente? | Evidencia concreta y evaluación de propósito |
|---|---|---|
| **Exceso de tarjetas y contenedores anidados** | **Parcial** | En `NegotiationCard.tsx`, una card (`atp-card`) anida otra caja de oferta (`bg-neutral-800 border-neutral-700`) y otra de contraoferta; en `MusicianEngagements` / `OrganizerContractsList`, abrir "Ver negociación" incrusta una `atp-card` completa dentro de una fila de tabla (`bg-black p-4`), generando triple encapsulado innecesario. |
| **Abuso de bordes redondeados** | **Bajo, pero inconsistente** | No abusa de `rounded-2xl/3xl`, pero mezcla sin regla `rounded-none` (Home/tablas/cards de evento), `rounded-md` (`.atp-*`, Navbar), `rounded-lg` (`LogoutButton`, `NotificationBell`) y `rounded-full` (`StatusBadge`). |
| **Gradientes y efectos decorativos innecesarios** | **Sí (puntual en Home)** | `.home-hero` apila un gradiente diagonal rojo oscuro + rayas diagonales sutiles + `.home-hero-mark` con 7 filtros CSS + `mix-blend-mode: screen`. `.home-events-board::before` aplica `filter: blur(4px)` a toda la malla de amplificador, convirtiendo una textura física interesante en un fondo borroso y pesado. |
| **Uso excesivo de badges** | **Parcial** | No satura las cards públicas, pero en `NegotiationCard` aparecen dos `StatusBadge` simultáneos (estado de contratación + estado de oferta) con estética de píldora gris indistinguible. Además, existen 2 estilos de badges distintos para el mismo concepto. |
| **Iconografía repetitiva o artificial** | **Sí (inconsistencia de fuentes)** | Conviven 4 lenguajes iconográficos: ilustraciones serigráficas propias, emojis de SO (`🎸`, `🤝`), símbolos Unicode (`✓`, `⇄`, `✕`, `×`) y SVG Heroicons (`NotificationBell`). Los emojis rompen el tono profesional y se renderizan distinto en cada SO. |
| **Jerarquía tipográfica débil** | **Sí (en áreas operativas)** | `Bebas Neue` en mayúsculas aporta impacto en títulos, pero usar `Barlow Condensed` para párrafos, labels, inputs y celdas de tabla comprime horizontalmente la lectura. Los `dt` y `label` en `0.75rem` uppercase tracking alto compiten con el dato real. |
| **Composiciones monótonas** | **Sí (en detalles y dashboards)** | `app/events/[id]/page.tsx` y `app/projects/[id]/page.tsx` repiten exactamente la misma pila vertical de secciones separadas por `border-b border-neutral-800` con el mismo patrón `kicker → h2 → contenido`, y la información clave se duplica entre el header y el cuerpo. |
| **Falta de contraste visual** | **Sí (crítico)** | Uso extendido de `neutral-500` y `neutral-600` sobre fondos casi negros (`#090909`–`#171717`), y texto pequeño sobre `#ed1c24`. |
| **Espacios vacíos sin intención** | **Sí (en 1440px)** | `.event-card-grid` limita las 3 columnas a `16.875rem` (270px) centradas, dejando ~440px horizontales vacíos en desktop. En `Dashboard` del músico, `ProjectCard` fija `max-w-[27.5rem]` dejando aire irregular a la derecha de cada columna. |
| **Estética genérica de dashboard SaaS** | **Sí (en paneles y auth)** | `AuthShell` (tarjeta centrada con `border-t-2 border-t-red-600`), `NotificationBell` (dropdown `bg-neutral-900 rounded-lg` clásico de plantilla Tailwind), `StatusBadge` (`rounded-full` en `emerald-950/amber-950/red-950`) y las cajas de KPI de `OrganizerEngagements` (`grid-cols-3` numérico) son intercambiables con cualquier SaaS genérico. |
| **Recursos gráficos artificiales** | **No en ilustraciones; sí en placeholders** | Las ilustraciones propias se ven orgánicas; en cambio, `.event-flyer-placeholder` (franja roja diagonal + líneas de escaneo + caja `"FLYER NO DISPONIBLE"` en gris `#737373`) luce técnica/fría y repetitiva cuando hay varios eventos sin flyer. |
| **Falta de identidad musical auténtica** | **Parcial** | Presente en la Home y las ilustraciones, pero casi ausente en `/projects`, `/auth/*` y ambos dashboards, donde el único vínculo con el rock es el color rojo y la fuente `Bebas Neue`. |

### 5.2. Problemas funcionales de usabilidad (UX) vs. problemas estéticos

#### Problemas funcionales de usabilidad (afectan comprensión, eficiencia o completitud de tareas)
1. **Navegación pública incompleta (`Navbar.tsx`, `Footer.tsx`):** un visitante no logueado no tiene enlace a `/projects` ("Buscar Bandas") ni a `/events` desde el header superior.
2. **Botón de entrada deshabilitado que parece un error (`EventCard.tsx:151-158`):** mostrar el precio o "Entrada gratuita" dentro de un `<button disabled className="bg-red-600 opacity-65 cursor-not-allowed">` hace que el usuario crea que el botón está roto o que falta loguearse, cuando el dato es puramente informativo (`docs/spec.md` §5.8).
3. **Historial de ofertas oculto en negociación (`NegotiationCard.tsx:54`):** solo se renderiza `contract.ofertas?.[0]` (la última oferta). Ni músico ni organizador pueden ver el historial de ofertas y contraofertas previas para evaluar la evolución del caché, obligándolos a recordar montos de memoria (violación de *Memory Bridge* y *Recognition Rather Than Recall*).
4. **Doble botón primario rojo en `Navbar` público logueado (`Navbar.tsx:40-46`, `LogoutButton.tsx:32`):** `Mi Panel` y `Cerrar sesión` tienen el mismo peso visual (`bg-red-600`), induciendo clics accidentales en cerrar sesión.
5. **Carga de flyer visible pero bloqueada al crear evento (`CreateEventModal.tsx:307-324`):** mostrar un uploader deshabilitado con explicación técnica sobre "carga provisional privada segura" genera frustración; debería comunicarse como paso posterior claro sin exponer arquitectura interna.
6. **Uso de `window.alert()` en `CreateEventModal.tsx:74` y `CreateProjectModal.tsx:69`:** interrumpe el flujo con un diálogo nativo del navegador fuera del sistema de feedback.
7. **Ausencia de `loading.tsx`, `error.tsx` y `not-found.tsx`:** transiciones lentas de Server Components sin skeleton/indicador y errores/404 sin salida guiada al inicio o cartelera.
8. **Modales sin `Escape` / focus trap y botones de cierre diminutos:** impiden usar la app solo con teclado y dificultan cerrar formularios en mobile.
9. **Mezcla de tuteo/voseo y referencias geográficas ajenas (`CABA`, `Palermo`, `Club Lucille`):** rompe cercanía y credibilidad frente a la escena de Rosario y Gran Rosario (`PRODUCT.md`).

#### Problemas puramente estéticos / de sistema visual
1. Desalineación de ancho máximo entre `Navbar`/`Footer`/Home (`max-w-7xl` = 80rem) y el resto de rutas (`.atp-container` = 76rem).
2. `bg-slate-950` (azul pizarra) en el contenedor raíz de Home frente a `#090909` (negro neutro) del resto del sitio.
3. Blur pesado en la textura de amplificador y filtros encadenados en la marca de agua del logo.
4. Emojis `🎸` y `🤝` desentonando con el set ilustrado serigráfico.
5. Inconsistencia de radios de borde y estilos de badges entre rutas.

### 5.3. Recorrido por personas (Impeccable `critique-rubric.md`)

- **Persona 1 — Músico independiente de Rosario ("Lucía", guitarrista de banda indie/rock):**
  - *Banderas rojas:* al crear su banda ve placeholder `"CABA"`; al buscar fechas en `/events` y abrir un evento ve la fecha/estado repetidos en 3 bloques; cuando negocia caché desde el dashboard en el celular, debe expandir una tabla (`Ver negociación`) que abre una tarjeta anidada con texto condensado chico y sin historial de ofertas previas; si presiona `Esc` para cerrar el modal de edición de proyecto, no responde.
- **Persona 2 — Organizador de ciclos en salas rosarinas ("Martín", productor independiente):**
  - *Banderas rojas:* al publicar una fecha encuentra el campo de flyer deshabilitado con jerga técnica y ejemplos de Palermo; gestionar postulaciones exige entrar al tab "Por revisar", clickear "Revisar", luego "Aceptar", luego "Confirmar" y luego saltar al tab "En negociación" para enviar la primera oferta (alta fricción de clics para múltiples bandas).
- **Persona 3 — Usuario dependiente de teclado/accesibilidad ("Sam"):**
  - *Banderas rojas:* queda atrapado o pierde el foco al abrir `CreateEventModal`, `CreateProjectModal`, `InviteModal`, `RatingModal` y cancelación de `NegotiationCard`; los textos secundarios (`neutral-500`/`600`) fallan contraste WCAG AA; los tabs no soportan navegación con flechas del teclado.
- **Persona 4 — Usuario móvil distraído ("Casey", 390px con una mano):**
  - *Banderas rojas:* botones `✕` de cierre de modales (~18px) y paginación (36px) por debajo del mínimo táctil de 44×44px; dropdown de notificaciones `w-80` con riesgo de recorte lateral; formularios largos de eventos/proyectos dentro de modales con doble scroll.

---

## 6. Evaluación por superficie

> **Nota metodológica:** Todas las puntuaciones del 1 al 10 son **orientativas basadas en inspección exhaustiva del código y los recursos gráficos**, pendientes de revalidación visual en navegador real (1440px / 768px / 390px) cuando el entorno disponga de dependencias y variables de ejecución.

### 6.1. Home y cartelera pública (`app/page.tsx`, `components/events/EventCard.tsx`, `components/events/EventLineupModal.tsx`)
- **Archivos clave:** `app/page.tsx`, `app/globals.css` (L279–L400), `components/events/EventCard.tsx`, `components/events/EventLineupModal.tsx`, `components/shared/Navbar.tsx`, `components/shared/Footer.tsx`.
- **Fortalezas:** titular con voz propia (`¿Cuál es tu próximo pogo?`), buscador directo arriba del pliegue, tarjetas en proporción de afiche 4:5, `EventLineupModal` bien resuelto en accesibilidad (focus trap + `Escape`).
- **Problemas concretos:**
  - `bg-slate-950` en root (`app/page.tsx:61`) contradice `#090909`.
  - `.event-card-grid` fija `minmax(0, 16.875rem)` en desktop, encogiendo los flyers y dejando márgenes laterales desproporcionados.
  - `.home-events-board::before` difumina con `blur(4px)` la textura de amplificador; `.home-hero-mark` encadena 7 filtros CSS.
  - Botón de entrada en `EventCard.tsx:151-158` es un `<button disabled>` rojo que parece roto.
  - Segundo párrafo del hero usa `text-neutral-500` (bajo contraste); paginación mide `36×36px` (`h-9 min-w-9`).
  - `h1` con `lg:whitespace-nowrap` puede provocar overflow en 1024px o zoom 200%.
  - `Navbar` público no enlaza a `/projects` ni a `/events`.
- **Oportunidades:** elevar la cartelera a una grilla editorial proporcional al contenedor, mostrar el precio de entrada como dato tipográfico claro (no botón deshabilitado), eliminar el blur sobre la malla y sumar acceso directo a Bandas y Cartelera.
- **Prioridad:** **P1**.
- **Puntuaciones orientativas:** Identidad visual **6/10** · Jerarquía **6/10** · Composición **5/10** · Usabilidad **6/10** · Consistencia **5/10** · Responsive **6/10**. *(Justificación: buena dirección conceptual en afiches y titular, penalizada por la grilla encogida en desktop, el botón de entrada deshabilitado y los efectos CSS pesados.)*

### 6.2. Cartelera de eventos / oportunidades para músicos (`app/events/page.tsx`, `components/events/MusicianEventCard.tsx`, `components/events/ApplyToEventModal.tsx`)
- **Archivos clave:** `app/events/page.tsx`, `components/events/MusicianEventCard.tsx`, `components/events/ApplyToEventModal.tsx`.
- **Fortalezas:** adapta inteligentemente el contenido según rol (público vs. músico con estado de convocatoria y postulación directa); banner claro cuando el músico aún no tiene proyectos activos; `ApplyToEventModal` soporta `Escape` y click en backdrop.
- **Problemas concretos:**
  - Mezcla `.atp-page` + `.home-typography` + `.home-events-board` (blur) + `atp-panel` (redondeado) + `MusicianEventCard` (esquinas rectas) + paginación recta.
  - `MusicianEventCard` no incluye el badge de fecha en esquina que sí tiene `EventCard`, creando inconsistencia entre dos cards hermanas.
  - Falta feedback visual de filtros activos o botón "Limpiar filtros" visible cuando hay resultados filtrados (solo aparece en empty state).
  - En `ApplyToEventModal`, falta focus trap y el mensaje de error de monto usa tuteo (`"Ingresa"`).
- **Oportunidades:** unificar anatomía de tarjeta de evento (variante pública vs. músico), agregar chip/botón de limpiar filtros y estandarizar el modal de postulación.
- **Prioridad:** **P1**.
- **Puntuaciones orientativas:** Identidad visual **5/10** · Jerarquía **6/10** · Composición **5/10** · Usabilidad **7/10** · Consistencia **4/10** · Responsive **6/10**.

### 6.3. Listado de proyectos musicales (`app/projects/page.tsx`, `components/projects/ProjectCard.tsx`)
- **Archivos clave:** `app/projects/page.tsx`, `components/projects/ProjectCard.tsx`, `app/artists/page.tsx`.
- **Fortalezas:** filtros relevantes (texto, género, ciudad) con labels explícitos; cards horizontales compactas que permiten escanear género, ciudad, descripción y caché orientativo rápidamente.
- **Problemas concretos:**
  - Sin paginación (a diferencia de `/events`) y sin botón para limpiar filtros cuando no hay resultados o tras filtrar.
  - `ProjectCard` tiene un diseño muy utilitario/frío (imagen `38%` con `object-contain` sobre `bg-neutral-950`, placeholder `"Sin imagen del proyecto"` en `text-neutral-600` casi ilegible) y omite reputación o enlaces musicales en la card.
  - No está enlazado desde `Navbar` público ni `Footer`.
- **Oportunidades:** integrar en navegación pública, mejorar presencia visual de bandas (fotografía `object-cover` con encuadre cuidado + reputación visible) y agregar control de limpieza de filtros.
- **Prioridad:** **P1**.
- **Puntuaciones orientativas:** Identidad visual **4/10** · Jerarquía **6/10** · Composición **6/10** · Usabilidad **6/10** · Consistencia **6/10** · Responsive **7/10**.

### 6.4. Detalle de evento y detalle de proyecto (`app/events/[id]/page.tsx`, `app/projects/[id]/page.tsx`)
- **Archivos clave:** `app/events/[id]/page.tsx`, `components/events/EventParticipationPanel.tsx`, `app/projects/[id]/page.tsx`, `components/contracts/InviteModal.tsx`.
- **Fortalezas:** buen uso de `generateMetadata`, estructura clara con flyer/foto a la izquierda y metadatos con filete rojo a la derecha, enlaces externos validados (`isSafeExternalUrl`), reputación con `RockHandScore` y `RockHandScale`, empty states explicativos.
- **Problemas concretos:**
  - **Redundancia de información:** en detalle de evento, "Bandas confirmadas" y "Estado" se repiten 3 veces (header, Line-up y sección "Resumen de la fecha"); en detalle de proyecto, "Género musical" se repite entre header y "Datos del proyecto".
  - **Sin breadcrumb ni botón "Volver"** a la cartelera o al listado de bandas.
  - **CTA de participación/invitación enterrado al final de la página** (`EventParticipationPanel` e `InviteModal` están al fondo, debajo de descripción, line-up y valoraciones). En una pantalla de detalle, la acción principal del músico (postularse) o del organizador (invitar) debería estar accesible desde el encabezado o una columna lateral en desktop.
  - `InviteModal` carece de `Escape`, focus trap y usa tuteo (`"Debes seleccionar"`, `"Primero debes publicar"`).
- **Oportunidades:** eliminar secciones redundantes, elevar la acción principal (postular / invitar) a una posición prioritaria en desktop/mobile, agregar breadcrumb y diferenciar mejor el look editorial público.
- **Prioridad:** **P1**.
- **Puntuaciones orientativas:** Identidad visual **5/10** · Jerarquía **5/10** · Composición **5/10** · Usabilidad **6/10** · Consistencia **7/10** · Responsive **7/10**.

### 6.5. Login y registro (`app/auth/login/page.tsx`, `app/auth/register/page.tsx`, `components/auth/*`)
- **Archivos clave:** `components/auth/AuthShell.tsx`, `components/auth/LoginForm.tsx`, `components/auth/RegisterForm.tsx`.
- **Fortalezas:** excelente base de accesibilidad en formularios (`label`, `autoComplete`, `aria-invalid`, `aria-describedby`, `aria-busy`, `role="alert"`/`"status"`, `fieldset`/`legend` para selección de rol).
- **Problemas concretos:**
  - Estética de tarjeta SaaS genérica centrada (`atp-panel border-t-2 border-t-red-600`).
  - Tuteo generalizado (`"Inicia sesión"`, `"¿No tienes cuenta?"`, `"Regístrate aquí"`, `"Únete"`, `"¿Ya tienes cuenta?"`, `"Ingresa aquí"`) mezclado con el eyebrow `"Sumate a la escena"`.
  - En `RegisterForm`, el selector de rol (`Soy músico` / `Soy organizador de eventos`) no explica qué implica elegir un rol ni advierte que **no podrá cambiarse luego** (`docs/spec.md` §3).
  - Checkbox de "términos y condiciones" no enlaza a ningún documento ni explicación.
  - Sin toggle para mostrar/ocultar contraseña.
- **Oportunidades:** unificar voseo, agregar microcopy aclaratorio sobre el rol definitivo, mejorar contraste de labels/placeholders y darle carácter propio sin distraer del formulario.
- **Prioridad:** **P2**.
- **Puntuaciones orientativas:** Identidad visual **5/10** · Jerarquía **7/10** · Composición **6/10** · Usabilidad **7/10** · Consistencia **7/10** · Responsive **8/10**.

### 6.6. Dashboard del músico (`app/dashboard/musician/page.tsx`, `components/contracts/MusicianEngagements.tsx`, `components/projects/CreateProjectModal.tsx`)
- **Archivos clave:** `app/dashboard/musician/page.tsx`, `components/dashboard/DashboardHeader.tsx`, `components/contracts/MusicianEngagements.tsx`, `components/projects/ProjectCard.tsx` (`variant="dashboard"`), `components/projects/CreateProjectModal.tsx`.
- **Fortalezas:** buena síntesis inicial en `DashboardHeader` (rol, cantidad de proyectos, reputación); tabs claros en `MusicianEngagements` (`Confirmadas`, `Pendientes`, `Finalizadas`, `Canceladas`) con contadores y acciones contextuales (negociar, cancelar postulación, marcar completada, calificar).
- **Problemas concretos:**
  - `Barlow Condensed` aplicada a toda la tabla operativa dificulta el escaneo de fechas, direcciones y montos.
  - `DashboardEmptyState` usa emoji `🎸` en vez de una ilustración del set serigráfico.
  - `ProjectCard` (`variant="dashboard"`) limita su ancho a `max-w-[27.5rem]` dentro de `lg:grid-cols-2`, generando espacios vacíos asimétricos en 1440px.
  - En mobile (`390px`), `TabButton` en `grid-cols-2` reduce la tipografía a `0.7rem` (11.2px) en uppercase con `text-neutral-500` inactivo (muy difícil de leer).
  - `CreateProjectModal`: sin `Escape`, sin focus trap, botón `✕` diminuto, placeholder `"CABA"`, usa `window.alert()`, y en formularios largos dentro de un modal sin footer sticky (a diferencia de `CreateEventModal` que sí tiene footer sticky).
- **Oportunidades:** cambiar tipografía de cuerpo operativo a una sans legible (`Geist` u otra), unificar ancho de cards, reemplazar emoji por recurso propio y migrar formularios extensos o mejorar ergonomía de modales.
- **Prioridad:** **P1**.
- **Puntuaciones orientativas:** Identidad visual **4/10** · Jerarquía **6/10** · Composición **5/10** · Usabilidad **6/10** · Consistencia **5/10** · Responsive **5/10**.

### 6.7. Dashboard del organizador, eventos y postulaciones (`app/dashboard/organizer/page.tsx`, `components/events/OrganizerEventsList.tsx`, `components/events/CreateEventModal.tsx`, `components/contracts/OrganizerEngagements.tsx`)
- **Archivos clave:** `app/dashboard/organizer/page.tsx`, `components/events/OrganizerEventsList.tsx`, `components/events/CreateEventModal.tsx`, `components/contracts/OrganizerEngagements.tsx`, `components/contracts/OrganizerContractsList.tsx`, `components/contracts/OrganizerPostulationsList.tsx`.
- **Fortalezas:** agrupa en un solo flujo (`OrganizerEngagements`) el ciclo `Por revisar → En negociación → Confirmadas → Finalizadas → Historial` con contadores resumen arriba; usa las ilustraciones propias (`calendario-256.webp`, `contrato-256.webp`, `postulaciones-256.webp`) en empty states; bloquea fechas en edición cuando hay contratos activos con aviso explicativo.
- **Problemas concretos:**
  - `OrganizerEngagements` muestra 5 tabs (`grid-cols-2 sm:grid-cols-5`): en mobile (`390px`), 5 tabs en 2 columnas dejan un tab huérfano a ancho parcial y etiquetas muy apretadas.
  - Alta fricción de clics: revisar y aceptar una postulación requiere 3 clics (Revisar → Aceptar → Confirmar) y luego re-expandir la negociación en otro tab.
  - `CreateEventModal`: sin `Escape`/focus trap; botón `✕` diminuto; placeholders porteños (`Palermo`, `Club Lucille`, `Gorriti 5520`, `CABA`); campo de flyer deshabilitado con explicación técnica al crear; `window.alert()`; grilla de 3 columnas con `grid-rows-[2.75rem_auto_auto]` rígido que puede cortar labels si el texto escala al 200%.
  - Existen componentes paralelos/duplicados (`PostulationCard`, vistas no compactas de `OrganizerContractsList` y `OrganizerPostulationsList`) que añaden peso y riesgo de divergencia.
- **Oportunidades:** simplificar el flujo de revisión de postulaciones, usar tipografía sans clara en tablas, corregir `CreateEventModal` (accesibilidad, copy rosarino, manejo limpio del paso de flyer) y podar vistas duplicadas.
- **Prioridad:** **P1**.
- **Puntuaciones orientativas:** Identidad visual **4/10** · Jerarquía **6/10** · Composición **6/10** · Usabilidad **6/10** · Consistencia **5/10** · Responsive **5/10**.

### 6.8. Contrataciones y negociación (`components/contracts/NegotiationCard.tsx`)
- **Archivos clave:** `components/contracts/NegotiationCard.tsx`, `components/contracts/DeferredNegotiationCard.tsx`.
- **Fortalezas:** refleja las reglas de negocio (solo la contraparte puede aceptar/rechazar, una sola oferta vigente, confirmación con motivo obligatorio para cancelar, feedback inmediato).
- **Problemas concretos:**
  - **Solo muestra `ofertas[0]`:** no existe línea de tiempo ni historial desplegable de ofertas anteriores.
  - **Triple anidamiento visual** cuando se abre dentro de una fila de tabla (`table → row bg-black → atp-card → caja de oferta bg-neutral-800`).
  - Emoji `🤝` en acuerdo cerrado (rompe identidad; ya existe `contrato-256.webp` en `public/branding/`).
  - Tuteo (`"Ingresa un monto válido"`, `"¿Seguro que deseas cancelar..."`, `"Explica el motivo..."`).
  - Modal de cancelación interno sin `Escape` ni focus trap; feedback de error de validación del modal se renderiza fuera del modal (en el cuerpo de la card detrás del backdrop, invisible mientras el modal está abierto). **Bug funcional de UX.**
- **Oportunidades:** mostrar el historial de ofertas como línea de tiempo clara, corregir el feedback de error dentro del modal de cancelación, quitar el anidado redundante y reemplazar el emoji por el lenguaje gráfico del producto.
- **Prioridad:** **P0** (por error invisible en modal de cancelación + accesibilidad de modal) / **P1** (historial y legibilidad).
- **Puntuaciones orientativas:** Identidad visual **4/10** · Jerarquía **5/10** · Composición **4/10** · Usabilidad **5/10** · Consistencia **5/10** · Responsive **6/10**.

### 6.9. Notificaciones y valoraciones (`components/notifications/NotificationBell.tsx`, `components/ratings/*`)
- **Archivos clave:** `components/notifications/NotificationBell.tsx`, `components/ratings/RatingModal.tsx`, `components/ratings/RockHandRating.tsx`, `components/ratings/RockHandRatingSelector.tsx`.
- **Fortalezas:** `NotificationBell` maneja `Escape`, click outside, optimistic updates y tiempos relativos; `RockHandRatingSelector` tiene buen soporte de teclado, `aria-live="polite"`, `aria-pressed` y `motion-reduce`.
- **Problemas concretos:**
  - `NotificationBell`: estilo completamente desconectado del resto (`rounded-lg bg-neutral-900 shadow-xl`, SVG genérico); `w-80` fijo puede salirse del viewport en 390px si el header tiene varios ítems; errores de red se silencian sin aviso; no devuelve el foco al botón al cerrar con `Escape`.
  - `RatingModal`: sin `Escape` ni focus trap; botón `✕` sin área táctil mínima; tuteo (`"Selecciona"`, `"Comparte"`); `setTimeout` de 1200ms sin cleanup.
  - `RockHandIcon` a `18px` (en el botón trigger de `RatingModal.tsx:77`) pierde nitidez porque `valoracion-256.webp` es una ilustración detallada pensada para tamaños mayores.
- **Oportunidades:** adaptar el panel de notificaciones al sistema visual (y full-width/sheet en mobile), corregir accesibilidad de `RatingModal` y crear una versión simplificada/monocroma de la mano rockera para tamaños <24px (o reservar la ilustración para tamaños ≥28px).
- **Prioridad:** **P2**.
- **Puntuaciones orientativas:** Identidad visual **5/10** · Jerarquía **7/10** · Composición **6/10** · Usabilidad **6/10** · Consistencia **4/10** · Responsive **6/10**.

---

## 7. Evidencias y referencias a archivos

| Hallazgo | Archivo(s) y líneas |
|---|---|
| Dos sistemas CSS paralelos y `Barlow Condensed` como cuerpo | `app/globals.css:3-262` (`.atp-*`) vs. `app/globals.css:279-400` (`.home-*`), `app/globals.css:57,280` |
| `bg-slate-950` ajeno a la paleta + `whitespace-nowrap` en H1 + `neutral-500` en subtítulo | `app/page.tsx:61,69,77` |
| Grilla de cartelera encogida a `16.875rem` en desktop | `app/globals.css:371-376` |
| Blur GPU en cartelera + 7 filtros en marca de agua | `app/globals.css:309-322,341-353` |
| Botón de entrada deshabilitado con apariencia de CTA roto | `components/events/EventCard.tsx:151-158` |
| Dos botones rojos primarios juntos en Navbar público (`Mi Panel` + `Cerrar sesión`) y falta de links públicos | `components/shared/Navbar.tsx:25-65`, `components/auth/LogoutButton.tsx:29-33` |
| Placeholders de CABA/Palermo + flyer deshabilitado con jerga + `window.alert()` | `components/events/CreateEventModal.tsx:74,146,224,238,256,307-324`, `components/projects/CreateProjectModal.tsx:69,100` |
| Error de validación del modal de cancelación renderizado detrás del backdrop | `components/contracts/NegotiationCard.tsx:114-116,154-165,323-373` |
| Historial de ofertas oculto (solo `ofertas[0]`) + emoji `🤝` | `components/contracts/NegotiationCard.tsx:54,176` |
| Emoji `🎸` en dashboard del músico + `max-w-[27.5rem]` en cards | `app/dashboard/musician/page.tsx:63`, `components/projects/ProjectCard.tsx:43` |
| Modales sin `Escape` ni focus trap + botones `✕` <44px | `CreateEventModal.tsx:103-122`, `CreateProjectModal.tsx:85-90`, `InviteModal.tsx:85-106`, `RatingModal.tsx:82-102`, `NegotiationCard.tsx:323-373` |
| Contraste insuficiente `neutral-600` (~2.3:1) | `components/shared/Footer.tsx:43`, `components/projects/ProjectCard.tsx:57,150`, `app/projects/[id]/page.tsx:108`, `components/shared/ImageUploadField.tsx:76` |
| Redundancia de datos en páginas de detalle | `app/events/[id]/page.tsx:126,189-191,228-251`, `app/projects/[id]/page.tsx:120-122,142-157` |
| Mezcla de tuteo y voseo | `LoginForm.tsx:58,64,131,136`, `RegisterForm.tsx:247,252`, `RegisterPage:19`, `NegotiationCard.tsx:88,115,332,347`, `InviteModal.tsx:34,61`, `RatingModal.tsx:31,137` |
| Falta de `loading.tsx`, `error.tsx`, `not-found.tsx` | Raíz `app/` (verificado por listado completo de archivos) |

---

## 8. Hallazgos priorizados

### P0 — Bloqueantes (corregir primero; impiden completar tareas o violan WCAG AA)
1. **Error invisible al validar motivo de cancelación en `NegotiationCard`**: si el usuario escribe <5 caracteres en el modal de cancelación, el mensaje de error se muestra en la card detrás del backdrop y el modal parece no responder.
2. **Accesibilidad de teclado en modales (`CreateEventModal`, `CreateProjectModal`, `InviteModal`, `RatingModal`, cancelación en `NegotiationCard`)**: sin `Escape`, sin focus trap, sin bloqueo de scroll y con botones de cierre <44px.
3. **Contraste WCAG AA fallido en textos operativos y botones**: `text-neutral-500`/`600` sobre fondos oscuros, `.atp-label` rojo de 12px sobre `#141414` y texto chico sobre `#ed1c24`.
4. **Falta de páginas de estado globales (`loading.tsx`, `error.tsx`, `not-found.tsx`)** exigidas por `AGENTS.md` §15.

### P1 — Impacto alto (definen calidad comercial, identidad y usabilidad clave)
5. **Unificar sistema visual y eliminar la dualidad `.atp-*` / `.home-*` / Tailwind ad-hoc** (tokens semánticos reales, radios consistentes, contenedor único, eliminar `bg-slate-950`).
6. **Separar tipografía display/editorial de la tipografía operativa**: dejar de usar `Barlow Condensed` como cuerpo en formularios, tablas y dashboards; usar una sans de alta legibilidad para lectura y gestión.
7. **Corregir navegación pública y jerarquía del `Navbar`**: agregar enlaces públicos a Cartelera (`/events`) y Bandas (`/projects`), y quitar el estilo rojo primario al `LogoutButton` público.
8. **Reemplazar el `<button disabled>` de precio de entrada en `EventCard`** por un bloque informativo claro y ampliar la grilla de cartelera en desktop (1440px).
9. **Mostrar historial completo de ofertas en `NegotiationCard`** y reducir el triple anidamiento visual dentro de las tablas de dashboard.
10. **Elevar CTAs principales y eliminar redundancias en `/events/[id]` y `/projects/[id]`** (postularse / invitar visibles sin scrollear toda la página + breadcrumb de retorno).
11. **Alinear copy y contexto a `PRODUCT.md`**: 100% español argentino con voseo consistente, ejemplos de Rosario y Gran Rosario, sin jerga técnica en `CreateEventModal` ni `window.alert()`, y ajustar el copy del `Footer` para tono de producto real.
12. **Eliminar blur costoso en `.home-events-board::before` y cadena de filtros en `.home-hero-mark`**, y reemplazar emojis (`🎸`, `🤝`) por el sistema visual del producto.

### P2 — Impacto medio
13. **Estandarizar badges de estado** (un único componente, diferenciando visualmente `NEGOCIANDO` / `PROPUESTA` / `CANCELADA` / `CONTRAOFERTADA`).
14. **Mejorar ergonomía mobile (`390px`)**: paginación ≥44px, tabs de `MusicianEngagements` y `OrganizerEngagements` con scroll horizontal limpio o pills legibles (nunca `0.7rem`), y panel de `NotificationBell` responsive sin riesgo de recorte.
15. **Explicar irreversibilidad del rol en `RegisterForm`** (`docs/spec.md` §3) y añadir botón mostrar/ocultar contraseña.
16. **Agregar limpieza de filtros visible** en `/events` y `/projects` y paginación en `/projects`.
17. **Limpiar componentes duplicados** (`PostulationCard`, variantes no compactas sin uso) y agregar navegación por flechas en `tablist`.

### P3 — Refinamiento
18. Completar `aria-describedby` en errores de `CreateEventModal` y `CreateProjectModal`.
19. Limpiar `setTimeout` en unmount en `RatingModal` e `InviteModal`.
20. Crear versión simplificada de `RockHandIcon` para tamaños <24px (o usarla solo ≥28px).
21. Estilizar el control `<input type="file">` de `ImageUploadField` de forma uniforme entre navegadores y añadir `motion-reduce` a zooms de flyers.

---

## 9. Exploración de tres direcciones artísticas posibles

> **Carácter exploratorio:** Ninguna dirección queda fijada en esta fase. Todas respetan `PRODUCT.md` (Rosario y Gran Rosario, rock y géneros afines, autenticidad, energía, pertenencia, cercanía, profesionalismo y confianza), conservan el logo actual (`public/branding/arma-tu-pogo-logo.png`), diferencian páginas públicas (expresivas/editoriales) de áreas privadas (claras/eficientes) y evitan clichés (llamas, calaveras, neón, texturas que perjudiquen lectura).

### Dirección 1 — "Cartelera & Fanzine Contemporáneo" *(Editorial de recitales)*
- **Concepto:** inspirada en la pegatina de afiches de recitales independientes en Rosario, revistas musicales contemporáneas (*Bandcamp Daily*, *Resident Advisor*) y serigrafía de dos tintas. La interfaz actúa como una pared curada donde los flyers de las bandas son los protagonistas absolutos.
- **Personalidad:** auténtica, vibrante, cultural, curatorial y segura.
- **Lenguaje tipográfico:** display condensado de alto impacto (`Bebas Neue` o alternativa con acentos más cuidados como `Anton` / `Oswald` / `Syne`) solo para titulares editoriales, nombres de fechas y números de grilla; **sans geométrica/neo-grotesca limpia (`Geist` o `Inter` / `Plus Jakarta Sans`)** para todo cuerpo, formularios y dashboards; **monospace (`Geist Mono`)** para fechas, horarios, cachés y cupos (`02/04`).
- **Tratamiento del color:** lienzo oscuro carbón mate (`#0D0D0C`), papel hueso cálido (`#F4EFE6`) para texto y bloques de alto contraste, rojo señal del logo ajustado a contraste seguro (`#E5242B` en fondos grandes / `#FF5C61` para texto sobre oscuro) usado con disciplina quirúrgica (máximo 1 acento por vista).
- **Composición:** grillas editoriales con líneas divisorias finas (`1px`), numeración de fechas/line-up (`01`, `02`), ritmo asimétrico en Hero y detalles de eventos; sin tarjetas anidadas innecesarias.
- **Fotografía e ilustración:** flyers 4:5 grandes y limpios (`object-cover` o marco con aire controlado), retratos de bandas con tratamiento editorial, ilustraciones serigráficas existentes integradas como sellos de sección (sin emojis).
- **Aplicación en páginas públicas:** Hero con peso tipográfico fuerte, franja de búsqueda integrada tipo índice de cartelera, afiches protagonistas en 3–4 columnas fluidas y detalles de recital con sensación de programa impreso.
- **Aplicación en dashboards:** baja el volumen expresivo — usa la misma paleta neutra y líneas finas, pero con tipografía sans legible, tablas claras, estados bien codificados y paneles laterales/drawers para negociar sin triplicar cajas.
- **Ventajas:** continuidad natural con el logo y las ilustraciones existentes; gran diferenciación frente a SaaS genéricos; excelente soporte para flyers reales.
- **Riesgos:** si no se disciplina el uso de mayúsculas y rojo, puede volverse densa o visualmente agresiva en pantallas de gestión.

### Dirección 2 — "Backstage & Rider Técnico" *(Precisión de escena en vivo)*
- **Concepto:** inspirada en la cultura real del armado de fechas: hojas de ruta, riders técnicos, pases de backstage, planillas de sonido y consolas analógicas (traducido a diseño digital plano y contemporáneo, sin skeuomorfismo).
- **Personalidad:** profesional, directa, confiable, precisa, pensada como herramienta seria para la industria independiente.
- **Lenguaje tipográfico:** sans grotesca sólida (`Space Grotesk` o `Archivo` / `Barlow` sin condensar) para titulares, `Geist` para interfaz y fuerte protagonismo de `Geist Mono` para horarios, direcciones, cachés y estados de contratación (dando lectura instantánea de datos críticos).
- **Tratamiento del color:** grafito técnico (`#111214`) y pizarra oscura neutra (`#181A1D`), blanco cálido (`#F5F3EE`), acento rojo del logo reservado estrictamente a acción primaria y alertas, más acentos funcionales sobrios (ámbar cálido para negociación, verde salvia para acuerdos cerrados).
- **Composición:** retícula modular muy ordenada, estructura de "ficha técnica" con etiquetas claras y separadores horizontales nítidos; jerarquía basada en alineación, peso y tabular-nums.
- **Fotografía e ilustración:** fotografía documental/en vivo tratada con encuadres limpios y sobrios; las ilustraciones serigráficas se reservan para estados vacíos y momentos de confirmación (acuerdo cerrado, primera publicación).
- **Aplicación en páginas públicas:** cartelera sobria y ultra escaneable tipo agenda cultural contemporánea, donde fecha, sala, localidad, entrada y bandas se leen en menos de 2 segundos.
- **Aplicación en dashboards:** es su terreno más fuerte — dashboards de altísima claridad operativa, negociación tipo línea de tiempo auditable, excelente legibilidad en mobile y desktop.
- **Ventajas:** máxima usabilidad y sensación de producto comercial serio; reduce drásticamente la carga cognitiva en negociaciones y cupos.
- **Riesgos:** puede percibirse demasiado fría o "técnica" en la Home pública si no se dosifica suficiente energía y calidez comunitaria.

### Dirección 3 — "Prensa & Vinilo" *(Editorial luminoso con bloques de escenario)*
- **Concepto:** rompe el estereotipo automático de "rock = fondo negro total" inspirándose en entradas impresas, fanzines en papel crudo, tapas de vinilo y prensa musical independiente. Combina **superficies claras en papel cálido** para lectura y gestión con **bloques oscuros puntuales** para el header, el escenario de flyers o el detalle de portada.
- **Personalidad:** cercana, contemporánea, diurna, legible y radicalmente distinta del mar de dashboards oscuros genéricos.
- **Lenguaje tipográfico:** display con personalidad editorial (`Bebas Neue` o `Oswald` + alternativa serif/grotesca de apoyo) en tinta negra intensa (`#111111`), cuerpo en sans humanista/neo-grotesca (`Geist` / `DM Sans`) con excelente confort de lectura prolongada.
- **Tratamiento del color:** fondo base hueso/papel (`#F6F2EA`), superficies blancas cálidas (`#FFFDF9`), tinta carbón (`#121212`) con contraste altísimo (>15:1), negro escenario (`#0D0D0D`) para barra superior y contenedores de flyers, y rojo del logo (`#D91B22`) que vibra con fuerza auténtica sobre papel claro.
- **Composición:** estética de revista impresa y agenda de recitales: bordes finos negros (`1px solid #121212` o grises cálidos), aire generoso, encabezados fuertes y tablas con contraste impecable.
- **Fotografía e ilustración:** el logo en púa y las ilustraciones serigráficas (que ya combinan tinta negra, crema y rojo) encajan de forma sobresaliente sobre papel claro, casi como impresión real.
- **Aplicación en páginas públicas:** Home y cartelera con gran impacto editorial, contraste inmejorable al sol desde el celular (uso real yendo a un recital) y flyers que resaltan sobre el papel.
- **Aplicación en dashboards:** formularios, tablas de postulaciones y negociaciones mucho más cómodos y menos fatigantes que en modo oscuro total, con sensación inmediata de producto comercial maduro.
- **Ventajas:** diferenciación instantánea; accesibilidad y contraste superiores por defecto; enorme afinidad con el estilo serigráfico del logo y las ilustraciones.
- **Riesgos:** es el cambio más grande respecto al fondo oscuro actual; requiere cuidar que no se sienta "corporativo" ni pierda la energía nocturna del recital (equilibrándolo con bloques oscuros de alto impacto).

---

## 10. Roadmap recomendado de rediseño

| Fase | Objetivo | Alcance concreto |
|---|---|---|
| **Fase 2 — Dirección artística y `DESIGN.md`** | Elegir y validar una de las 3 direcciones (o híbrido acordado) y formalizar el sistema de diseño. | Definir tokens finales (color con contraste AA verificado, tipografía display vs. operativa, radios, espaciado, badges, iconografía) y documentarlos en `DESIGN.md`. |
| **Fase 3 — Cimientos transversales (P0 + Tokens)** | Resolver bloqueantes antes de rediseñar pantallas individuales. | Consolidar `globals.css` y tokens; crear primitiva accesible de Modal (`Escape`, focus trap, scroll lock, botón cierre ≥44px) y Tabs con teclado; agregar `loading.tsx`, `error.tsx`, `not-found.tsx`; corregir contraste AA y el bug de error en `NegotiationCard`. |
| **Fase 4 — Superficies públicas y descubrimiento** | Elevar la cara editorial y comercial del producto. | Rediseñar `Navbar` (navegación pública completa + jerarquía de `LogoutButton`), `Footer`, Home (`/`) con grilla fluida y sin blur pesado, `/events`, `/projects`, `/events/[id]` y `/projects/[id]` (elevando CTAs y quitando redundancias). |
| **Fase 5 — Áreas privadas, negociación y formularios** | Maximizar claridad y eficiencia operativa para músicos y organizadores. | Rediseñar ambos dashboards con tipografía operativa legible, historial de ofertas en `NegotiationCard`, revisión ágil de postulaciones, `CreateEventModal`/`CreateProjectModal` (voseo + Rosario + sin `window.alert()`), `NotificationBell` y `RatingModal`. |
| **Fase 6 — Verificación integral en navegador y QA** | Validar visual, funcional y técnicamente. | Levantar entorno local, probar 1440px / 768px / 390px en navegador real, correr `impeccable detect` / `audit`, teclado completo, `npx tsc --noEmit`, `npm run lint`, `npm test -- --run` y `npm run test:e2e`. |


---

## 11. Fase 1B — Validación visual en navegador y cierre de auditoría

> **Dirección conceptual aprobada para Fase 2:** **Rock Editorial** — combinando *Cartelera & Fanzine Contemporáneo* en superficies públicas con *Backstage & Rider Técnico* en superficies privadas, bajo una misma identidad visual cohesiva. (Sin tokens, paleta ni tipografías definitivas todavía.)

### 11.1. Alcance real de la inspección en navegador y limitaciones

- **Rama verificada:** `feature/ui-redesign`. Dependencias instaladas localmente mediante `npm ci` (sin modificar `package.json`, `package-lock.json` ni código).
- **Entorno inspeccionado:** despliegue público en Vercel (`https://armatupogo.vercel.app`) en **modo estrictamente de solo lectura** (sin crear cuentas, sin enviar formularios y sin alterar datos de producción), utilizando Chromium headless vía Playwright (`channel: "chrome"`) a **1440×900 (desktop)** y **390×844 (mobile)**.
- **Superficies inspeccionadas visualmente (16 capturas completas + métricas DOM):**
  - Home (`/`) + modal `Bandas de la noche` (`home-desktop.png`, `home-mobile.png`, `home-lineup-modal-desktop.png`, `home-lineup-modal-mobile.png`).
  - Cartelera (`/events`) (`events-desktop.png`, `events-mobile.png`).
  - Listado de proyectos musicales (`/projects`) (`projects-desktop.png`, `projects-mobile.png`).
  - Detalle de evento (`/events/<id>`, evento real *"ULTIMA DEL AÑO"* en Floyd, Rosario) (`event-detail-desktop.png`, `event-detail-mobile.png`).
  - Detalle de proyecto (`/projects/<id>`, proyecto real *"Aabc"*) (`project-detail-desktop.png`, `project-detail-mobile.png`).
  - Login (`/auth/login`) y Registro (`/auth/register`) (`login-desktop.png`, `login-mobile.png`, `register-desktop.png`, `register-mobile.png`).
- **Superficies NO inspeccionadas en navegador (motivo exacto):**
  - **Dashboards (`/dashboard/musician`, `/dashboard/organizer`), negociaciones (`NegotiationCard`), `NotificationBell` abierta y modales autenticados (`CreateEventModal`, `CreateProjectModal`, `ApplyToEventModal`, `InviteModal`, `RatingModal`).**
  - **Motivo:** el entorno local no dispone de Docker ni Supabase local instalados ni archivos `.env` / `.env.local` / `.env.e2e`, lo que impide levantar el entorno E2E aislado con sesiones autenticadas; y sobre el despliegue de Vercel no corresponde registrar usuarios ni autenticarse contra producción. No se simularon resultados: los hallazgos sobre estas pantallas siguen sustentados en el análisis de código de Fase 1 (más la confirmación por cascada CSS del bug `atp-container w-full` detallado abajo).

### 11.2. Evidencias visuales y métricas medidas (1440 px vs. 390 px)

| Superficie | Viewport | Overflow X | Alto total | Fuente efectiva de página | Ancho `h1` / Grilla | Hallazgo visual dominante |
|---|---|---|---:|---|---|---|
| Home (`/`) | 1440×900 | No (`1440/1440`) | 1270 px | `Barlow Condensed` | `h1`: 1152 px · Grid: 1216 px · Card: **270 px** | Con 1 evento real, la card queda desplazada ~200 px a la derecha del título `"CARTELERA DE RECITALES"` flotando sobre fondo borroso; botón rojo deshabilitado `"Comprar entrada · $10.000"` parece CTA roto; hora `"05:00 P. M. HS"` parte `"HS"` en línea huérfana. |
| Home (`/`) | 390×844 | No (`390/390`) | ~1750 px | `Barlow Condensed` | Card a 100% ancho | Composición mucho más equilibrada que en desktop; persisten el botón de entrada confuso, `"05:00 P. M. HS"`, subtítulo del hero casi invisible y header sin nombre de marca ni enlaces de exploración. |
| Modal `Bandas de la noche` | 1440×900 | No | Modal centrado | `Barlow Condensed` | — | Limpio y legible, con buen filete rojo lateral por banda (`BANDA 01 / TERRA`), pero completamente recto (`0px`) en contraste con los modales `.atp-modal` redondeados. |
| Cartelera (`/events`) | 1440×900 | No (`1440/1440`) | 1089 px | `Barlow Condensed` | `h1`: 1152 px · Card: **270 px** | Choque visual inmediato entre barra de búsqueda redondeada (`atp-panel`) y card de evento completamente recta debajo, además de desalineación del borde izquierdo entre buscador y card. |
| Listado proyectos (`/projects`) | 1440×900 | No (`1440/1440`) | 900 px | `Barlow Condensed` | **`h1`: 1376 px** *(rompe `76rem`)* | `w-full` pisa el `max-width` de `.atp-container`, estirando la página a todo el viewport mientras `Navbar` y `Footer` quedan en `max-w-7xl`; en las 3 cards queda una franja negra vacía debajo del cuadrado de imagen. |
| Listado proyectos (`/projects`) | 390×844 | No (`390/390`) | ~1650 px | `Barlow Condensed` | 1 col | La franja negra vacía debajo del recuadro `"SIN IMAGEN DEL PROYECTO"` es aún más notoria; `"SIN IMAGEN DEL PROYECTO"` apenas se lee. |
| Detalle evento (`/events/[id]`) | 1440×900 | No (`1440/1440`) | ~1600 px | `Barlow Condensed` | Header a 1440 px vs. cuerpo `max-w-5xl` | Desalineación abrupta entre encabezado a ancho completo (por `w-full`) y cuerpo centrado; `"Domingo, 6 De Diciembre De 2026"` con `"De"` en mayúscula y `"05:00 p. m. a 09:00 p. m. hs"`; CTA `"Iniciar sesión para postularte"` al final de todo; pillarboxes grises laterales en el flyer. |
| Detalle evento (`/events/[id]`) | 390×844 | No (`390/390`) | ~2200 px | `Barlow Condensed` | 1 col | El enlace `"Ver perfil público"` de la banda confirmada aparece centrado y flotando sin borde ni fondo debajo del nombre de la banda; pillarboxes grises visibles a los costados del flyer. |
| Detalle proyecto (`/projects/[id]`) | 1440×900 | No (`1440/1440`) | ~1400 px | `Barlow Condensed` | Header a 1440 px vs. cuerpo `max-w-5xl` | Sección `"DATOS DEL PROYECTO"` ocupa un bloque entero para repetir solo `"GÉNERO MUSICAL: Rock"` (ya visible arriba); mucho vacío negro a la derecha del encabezado; placeholder `"SIN IMAGEN DEL PROYECTO"` casi ilegible. |
| Login y Registro (`/auth/*`) | 1440×900 y 390×844 | No | 844–999 px | `Barlow Condensed` | Card centrada | Estética genérica de tarjeta SaaS oscura; radios/checkbox sin marcar en blanco puro brillante (`accent-red-600` no estiliza el estado unchecked); labels rojos de 12px sobre `#141414` tensos a la lectura; tuteo visible (`"¿No tienes cuenta?"`, `"Únete"`). |

### 11.3. Reconciliación de hallazgos de Fase 1 (Confirmados, Matizados y Descartados)

- **Confirmados visualmente en navegador:**
  - Grilla de cartelera encogida (`270px`) y desproporcionada en 1440px (aún más grave cuando hay 1 o 2 fechas).
  - Contraste deficiente en el segundo párrafo del hero, copyright del footer, placeholders de inputs y textos `"SIN IMAGEN DEL PROYECTO"`.
  - Botón de entrada deshabilitado (`"Comprar entrada · $10.000"`) en `EventCard` induce claramente a pensar que se puede comprar entrada o que el botón está roto.
  - Marca de agua `.home-hero-mark` con 7 filtros CSS se percibe como una mancha borrosa rojiza con texto cortado (`"TU"`), y `.home-events-board::before` con `blur(4px)` vuelve fangosa la malla de amplificador.
  - Mezcla de radios (`0px` en cards de evento y modal de line-up vs. `6px/8px` en buscador de `/events`, `Navbar`, `AuthShell` y `ProjectCard`).
  - Redundancia real y muy notoria en `/events/[id]` y `/projects/[id]`, con CTAs al final de la página.
  - Estética genérica SaaS en `/auth/login` y `/auth/register`, más inconsistencia de tuteo/voseo.
  - Ausencia de enlaces a `/projects` y `/events` en el `Navbar` público.
  - `Barlow Condensed` aplicada globalmente al cuerpo de texto, inputs y formularios.
- **Matizados / ajustados tras inspección real:**
  - **Responsive en Home mobile (390 px):** el layout móvil de Home y la cartelera es más armónico de lo estimado solo desde código; el problema grave de composición de `.event-card-grid` es específicamente de **desktop (≥1024 px)**.
  - **H1 con `lg:whitespace-nowrap` (`app/page.tsx:69`):** en 1440 px entra sobrado (`1152px × 74px`, sin overflow); el riesgo queda acotado a 1024 px o zoom 200%, por lo que se mantiene como mejora P2, no problema bloqueante en 1440 px.
  - **Imágenes rotas:** `0` imágenes rotas en todas las superficies públicas inspeccionadas (el flyer de Floyd y el logo de Terra cargaron correctamente).
- **Descartados:**
  - **Overflow horizontal en 390 px en rutas públicas y auth:** verificado en `0` de 7 rutas (`scrollWidth === clientWidth` en todas).

### 11.4. Nuevos problemas detectados en la inspección visual

1. **[P1 — Bug CSS sistémico de contenedor] `w-full` anula `width: min(100%, var(--content-width))` en `.atp-container`:** en Tailwind v4, las utilidades (`@layer utilities`) tienen mayor prioridad que `@layer components`. Como `app/projects/page.tsx:28`, `app/events/[id]/page.tsx:102`, `app/projects/[id]/page.tsx:89`, `app/dashboard/musician/page.tsx:42` y `app/dashboard/organizer/page.tsx:105` combinan `className="atp-container w-full ..."`, el ancho máximo de `76rem` queda completamente anulado y esas páginas se estiran a 100% del viewport (1376 px útiles en 1440 px), rompiendo la alineación con `Navbar`/`Footer` (`max-w-7xl`) y con los bloques internos `max-w-5xl`.
2. **[P1 — Defecto visual en `ProjectCard`] Franja negra vacía bajo la imagen en `/projects` (desktop y mobile):** la columna izquierda (`38%`) contiene un `aspect-square w-full`, pero la columna de texto derecha es más alta que el cuadrado, dejando una banda negra muerta en la parte inferior izquierda de todas las tarjetas de proyectos (`components/projects/ProjectCard.tsx:136-156`).
3. **[P2 — Formato de fecha y hora defectuoso en producción]:** en `EventCard` y `/events/[id]`, `toLocaleTimeString("es-AR")` renderiza formato 12h (`"05:00 p. m."`) al que se concatena `"hs"`, produciendo `"05:00 P. M. HS"` (con `"HS"` huérfano en segunda línea en desktop) y `"05:00 p. m. a 09:00 p. m. hs"`. Además, `capitalize` en `/events/[id]` convierte `"de"` en `"De"` (`"Domingo, 6 De Diciembre De 2026"`). Debe forzarse `hour12: false` (`17:00 hs`) y capitalizar solo la primera letra.
4. **[P2 — Link de line-up huérfano en mobile (`/events/[id]`)]:** en 390 px, `"Ver perfil público"` (`atp-button-ghost` dentro de `flex-col`) aparece centrado en el vacío sin borde ni fondo, perdiendo asociación visual con la banda `TERRA`.
5. **[P2 — Controles nativos sin tema oscuro en `/auth/register`]:** los `<input type="radio">` y `<input type="checkbox">` sin seleccionar renderizan en blanco puro estridente sobre `#141414` porque falta `color-scheme: dark` en `:root` o estilo explícito para estado unchecked.
6. **[P2 — Desalineación izquierda en cartelera cuando hay <3 eventos]:** `justify-content: center` sobre `repeat(3, minmax(0, 16.875rem))` desplaza la primera tarjeta ~200 px hacia adentro respecto al encabezado `"CARTELERA DE RECITALES"` y al buscador en `/events`.

### 11.5. Ajustes de prioridades (P0–P3) tras validación real

| Hallazgo | Prioridad Fase 1 | Prioridad ajustada Fase 1B | Justificación por impacto visual real |
|---|---|---|---|
| Bug `atp-container w-full` (rompe `max-width` en `/projects`, detalles y dashboards) | *(Nuevo)* | **P1** | Rompe la grilla global de 5 páginas completas en 1440 px y crea escalones entre header, contenido y footer. |
| Franja negra bajo imagen en `ProjectCard` | *(Nuevo)* | **P1** | Visible en el 100% de las tarjetas de `/projects` tanto en desktop como en mobile; da sensación de maquetación rota. |
| `EventCard` con botón rojo deshabilitado `"Comprar entrada · $10.000"` | P1 | **P1 (sube al tope de P1)** | En render real se percibe literalmente como un CTA de compra fallido o bloqueado. |
| Grilla `.event-card-grid` centrada en `16.875rem` | P1 | **P1 (confirmado alto en desktop)** | Con 1–2 eventos reales en Rosario, el resultado en 1440 px luce roto/desalineado. |
| Formato `"05:00 P. M. HS"` y `"6 De Diciembre De 2026"` | *(Nuevo)* | **P2** | Afecta credibilidad editorial y legibilidad de fechas en Home y Detalle. |
| `h1` con `lg:whitespace-nowrap` | P2 | **P3** | En 1440 px no rompe; riesgo acotado a ~1024 px / zoom 200%. |
| Controles nativos blancos en `/auth/register` + link centrado en line-up mobile | *(Nuevo)* | **P2** | Degradan percepción de calidad comercial en flujos visibles. |

*(Los P0 de Fase 1 se mantienen intactos: error invisible en modal de cancelación de `NegotiationCard`, accesibilidad de teclado/cierre en 5 de 6 modales, contraste WCAG AA fallido en `neutral-500`/`600` y botones rojos pequeños, y ausencia de `loading.tsx`, `error.tsx` y `not-found.tsx`.)*

### 11.6. Recomendaciones concretas para desarrollar la dirección **Rock Editorial** (Fase 2)

Para que **Cartelera & Fanzine Contemporáneo** (público) y **Backstage & Rider Técnico** (privado) funcionen como **una sola marca** y no como dos sitios pegados, `DESIGN.md` debería estructurarse sobre estos principios concretos:

1. **Un único esqueleto estructural compartido:**
   - Un solo contenedor maestro (corrigiendo el conflicto `atp-container` + `w-full` usando `max-w` explícito en lugar de `width: min(...)`) compartido por `Navbar`, `Footer`, superficies públicas y dashboards.
   - Un solo sistema de radios coherente (ej. aristas rectas o micro-radio `2px–4px` en todo el producto: afiches, botones, inputs, modales y badges, abandonando píldoras `rounded-full` SaaS y tarjetas `rounded-lg`).
   - `color-scheme: dark` en `:root` para unificar inputs nativos, scrollbars, radios y datepickers.
2. **Una sola familia tipográfica con dos registros claros:**
   - **Registro Editorial (público):** display condensado en titulares principales, nombres de fechas y números de grilla/line-up (`01`, `02`), acompañado de sans legible para descripciones y monospace para metadatos de fecha/hora/precio (`SAB 06 DIC · 17:00 HS · $10.000`).
   - **Registro Técnico (privado/dashboards):** la **misma** sans legible (`Geist` o equivalente que se defina en Fase 2) como cuerpo operativo en tablas, formularios y negociaciones, y **monospace tabular (`tabular-nums`)** para fechas, cupos (`1/3`) y montos de caché (`$50.000`), reservando la display solo para el título de página o sección.
3. **Un solo sistema de color con acento disciplinado y contraste AA verificado:**
   - Misma base neutra carbón mate + tinta crema cálida + rojo señal derivado del logo en todo el producto (sin `bg-slate-950` ni grises por debajo de 4.5:1).
   - En **público**, el contraste y la escala editorial (bloques de fecha, filetes finos `1px`, flyers grandes) dan la energía; en **privado**, el rojo queda reservado a la acción primaria única por vista y alertas críticas, usando tonos semánticos sobrios y consistentes para estados de negociación/acuerdo.
4. **Superficies públicas — Cartelera & Fanzine Contemporáneo:**
   - Eliminar el blur sobre la malla de amplificador y la marca de agua borrosa del hero; reemplazar por composición tipográfica limpia, filetes estructurales y flyers 4:5 en grilla fluida alineada a la izquierda (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4` con `justify-content: start`, sin encoger a `270px`).
   - Convertir el precio de entrada en dato editorial claro (ej. etiqueta/ficha `ENTRADA $10.000` o `GRATUITA`) junto a un único botón de acción real (`Ver fecha` / `Line-up`), eliminando el `<button disabled>` rojo.
   - En `/projects`, usar encuadre consistente de imagen (`aspect-[4/3]` o `aspect-square` a altura completa con `object-cover` y un placeholder editorial propio sin franja negra vacía).
   - En `/events/[id]` y `/projects/[id]`, subir la acción principal (postularse / invitar) a la parte superior derecha (columna sticky en desktop), eliminar secciones redundantes y agregar breadcrumb de retorno.
   - En `Navbar` público, exponer navegación directa a **Cartelera** (`/events`) y **Bandas** (`/projects`), y degradar `LogoutButton` público a acción secundaria/ghost.
5. **Superficies privadas — Backstage & Rider Técnico:**
   - Reemplazar el triple anidamiento de negociación (`tabla → fila negra → card → caja de oferta`) por un panel/drawer o fila expandida limpia con **línea de tiempo completa de ofertas y contraofertas** y error de cancelación renderizado dentro del modal.
   - Estandarizar una sola primitiva de Modal accesible (`Escape`, focus trap, scroll lock, botón cerrar ≥44×44px) y Tabs navegables con teclado.
   - Integrar el set serigráfico propio (`calendario`, `contrato`, `postulaciones`, `valoracion`) de forma consistente en empty states y hitos clave, eliminando emojis (`🎸`, `🤝`).
   - Unificar copy 100% en español argentino con voseo, ejemplos de Rosario y Gran Rosario, y formato horario 24h (`17:00 hs`).
