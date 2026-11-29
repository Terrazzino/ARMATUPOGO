---
name: armatupogo-ui-system
description: Autoridad de diseño y sistema UI/UX de Arma tu pogo (Rock Editorial Premium). Aplicar obligatoriamente antes de diseñar, crear o modificar cualquier superficie, componente, estilo o copy visual del proyecto.
---

# Arma tu pogo — UI System (`Rock Editorial Premium`)

Esta skill es la **autoridad visual específica de Arma tu pogo**. Toda modificación de interfaz, layout, estilos o copy debe seguirla junto con las fuentes de verdad del repositorio.

## 1. Lectura obligatoria antes de diseñar o editar UI

Antes de proponer o implementar cambios visuales, leer:

1. `PRODUCT.md` — contexto del producto, mercado (Rosario y Gran Rosario, rock y géneros afines), usuarios y lenguaje (español argentino con voseo).
2. `DESIGN.md` — tokens normativos, tipografía, contraste, shapes y reglas de componentes (**fuente de verdad visual**).
3. `AGENTS.md` — reglas de arquitectura, stack, seguridad, dependencias y testing.
4. `docs/spec.md` — fuente de verdad funcional (roles, entidades, estados y reglas de negocio).
5. `docs/design/references/home-rock-editorial-premium.png` — referencia visual principal aprobada (sin copiar sus eventos ficticios ni recortarla como fondo).

## 2. Dos registros bajo una misma identidad

- **Superficies públicas (`Cartelera & Fanzine Contemporáneo`):** Home (`/`), `/events`, `/projects`, `/events/[id]`, `/projects/[id]`, `/auth/*`. Expresivas y editoriales: fotografía en vivo (actualmente provisional reemplazable en `public/branding/home-hero.optimized.webp`), titulares de impacto en `Barlow Condensed 800 Italic`, títulos secundarios y wordmark en `Bebas Neue`, flyers originales íntegros (`4:5`, `object-contain`), chips informativos de precio en papel claro (`#F4EFE6`/`#0D0D0C`), y recursos gráficos propios de `public/branding/editorial/` (`paper-red.webp`, `paper-cream.webp`, `editorial-grain.webp`, `editorial-edge.webp`, `project-placeholder.webp`, `rating-star.svg`) reservados solo a hitos editoriales públicos y reputación.
  - Home usa `.atp-editorial-container` (`88rem`), `EventCard` `editorial-featured` (1 evento) / `editorial-poster` (2+ eventos), la franja compacta de 4 pilares (`#como-funciona`) sin tarjetas individuales y `Footer` `variant="editorial"` integrado.
  - `Navbar` público expone `Cartelera` y `Bandas y proyectos` (sin *¿Cómo funciona?*) sobre fondo `bg-canvas` sólido opaco al scrollear.
  - `/events` usa encabezado editorial compacto, `EventSearchBar` con conteo real de resultados y muro vertical `4:5` (`EventCard` `editorial-poster` / `MusicianEventCard`), compartiendo lógica, datos y tokens.
  - `/projects` funciona como directorio editorial de artistas diferenciado de `/events`: buscador con proporciones **45% / 30% / 25%** en desktop + conteo real de resultados (`N proyectos encontrados`), `ProjectCard` `editorial` vertical en desktop y horizontal compacto (`32%` visual `1:1`) en mobile, preservando fotos/logos reales (`object-contain`) y usando `project-placeholder.webp` (`1024×1024`) con `Sin imagen` en proyectos sin foto, género como kicker (`signal-red`), caché orientativo en `Geist Mono` **visible solo para organizadores autenticados y propietarios** (filtrado server-side), y `Ver perfil` como acción secundaria.
  - `/events/[id]` usa composición editorial de dos columnas en desktop (`34%` flyer `4:5` protagonista a la izquierda + ficha derecha con estado público natural `Fecha confirmada`, `Compartir recital` con `ShareButton`, bloque protagonista `ENTRADA GENERAL` en papel crema con `Ticket`, y `Sobre el recital` integrado debajo); en mobile prioriza título/estado → fecha/lugar/precio → flyer completo → descripción → line-up horizontal (`Bandas confirmadas`) → participación diferenciada por rol (separación server-side: sin caché ni capacidad para público ni organizadores ajenos).
  - `/projects/[id]` funciona como dossier artístico editorial de dos columnas en desktop (`34%` visual `1:1` a la izquierda + nombre en `Barlow Condensed 800 Italic`, `Compartir perfil` con `ShareButton`, género/ciudad/reputación destacada clicable en el encabezado, biografía y enlaces reales con detección de plataforma a la derecha); en mobile prioriza retorno → nombre/género/ciudad/reputación → imagen cuadrada centrada → biografía/enlaces → contratación según permisos → `REPUTACIÓN EN LA ESCENA` → `Footer`. Contratación y caché orientativo estrictamente filtrados server-side (solo organizadores autenticados y propietarios).
  - **Sistema de valoraciones (`Rock Star`):** único sistema oficial de puntuación mediante `RockStarIcon`, `RockStarRating` y `RockStarRatingSelector` (`rating-star.svg`, soporte decimal `es-AR`, estados activo/inactivo/parcial/interactivo/sin valoraciones) aplicado transversalmente en perfiles, modales y dashboards; `RockHandIcon` (`valoracion-256.webp`) se conserva únicamente como ilustración de marca en estados vacíos/confirmaciones.
  - **Autenticación (`/auth/login`, Fase 5A):** `AuthShell` `variant="editorial"` con split screen editorial `55/45` en desktop (`auth-login-hero.optimized.webp` + marca + `editorial-edge.webp` + titular inferior con `paper-red.webp` a la izquierda; `Volver al inicio` y formulario sin tarjeta flotante sobre `.home-editorial-surface` a la derecha). En mobile/tablet (`<lg`), flujo continuo arriba→abajo: fotografía superior con header integrado, transición orgánica de papel rasgado sin costura horizontal, titular con `paper-red.webp`, inputs con iconografía discreta y mostrar/ocultar contraseña, cierre hacia el registro separado únicamente por espaciado (sin separadores ornamentales), pie `ROSARIO · ESCENA INDEPENDIENTE` y fragmento discreto de `editorial-edge.webp` en la esquina inferior derecha.
  - `Footer` usa `variant="editorial"` **exclusivamente en Home (`/`)** y `variant="compact"` minimalista (solo marca + `Rosario, Argentina · © 2026 Arma tu pogo. Todos los derechos reservados.`) en exploración (`/events`, `/projects`), detalles (`/events/[id]`, `/projects/[id]`) y superficies operativas; `/auth/*` mantiene su cierre regional propio.
- **Superficies privadas (`Backstage & Rider Técnico`):** `/dashboard/musician`, `/dashboard/organizer`, tablas, formularios, negociaciones, notificaciones y modales. Máxima claridad y eficiencia operativa: `Geist` para lectura y controles, `Geist Mono` (`tabular-nums`) para fechas 24h, cupos y montos, cero texturas/blur de fondo y cero cajas anidadas redundantes.

## 3. Reglas obligatorias de implementación

- **Tokens y contraste:** usar exclusivamente los tokens de `DESIGN.md` (`#0D0D0C`, `#171716`, `#222221`, `#2B2B29`, `#363633`, `#7D7A74`, `#F4EFE6`, `#A5A29C`, `#98958F`, `#B5121A`, `#FF5C61`, `#ED1C24` solo marca/display/bordes). Declarar `color-scheme: dark`.
- **Tipografía:** `Barlow Condensed ExtraBold Italic` (`800`, `italic`, `--font-editorial-display`) **exclusivamente** para titulares editoriales de impacto (`Hero H1`, `POGO?`, `PRÓXIMAS FECHAS`, cierre editorial del Footer); prohibida como fuente de cuerpo u operativa. `Bebas Neue` para wordmark y títulos de tarjetas/pantallas; `Geist` para cuerpo, navegación, formularios y tablas; `Geist Mono` para datos numéricos y horarios 24h (`17:00 hs`). Evitar `skewX` artificiales.
- **Reutilización primero:** extender o consolidar componentes compartidos (`Navbar`, `Footer`, `EventCard`, `ProjectCard`, `StatusBadge`, primitiva única de Modal, Tabs) en lugar de crear variantes aisladas por pantalla.
- **Alturas mínimas y escalado:** usar `min-height` (nunca `height` fija) en botones e inputs; contenedor editorial público `.atp-editorial-container` (`88rem`) y contenedor operativo `.atp-container` (`80rem`) sin conflictos `w-full` vs `@layer components`.
- **Modales seguros:** `Escape`, focus trap, scroll lock, botón cerrar `≥44×44px`, errores dentro del modal, y protección contra cierre accidental si el formulario tiene cambios sin guardar o una operación está en curso.
- **Iconografía y activos:** usar `lucide-react` (una vez aprobada su instalación en fase de implementación), conservar el logo púa original y las ilustraciones serigráficas propias (`public/branding/*-256.webp`). Prohibido mezclar emojis (`🎸`, `🤝`).
- **Prohibiciones estrictas:** no usar patrones genéricos de IA (glassmorphism, gradientes decorativos, `rounded-full` en badges de estado, cajas anidadas en negociación, `<button disabled>` para precios informativos, `window.alert()`), no inventar métricas/testimonios/funcionalidades, no usar imágenes sin licencia y no alterar reglas de negocio, autorización ni contratos de backend sin aprobación previa.

## 4. Validación obligatoria por cambio

Ningún cambio visual se considera terminado sin verificar:

1. **Render real en navegador** en `1440px` (desktop), `768px` (tablet) y `390px` (mobile), con `0` overflow horizontal y buen comportamiento con `0`, `1`, `2` y `3+` elementos.
2. **Contraste efectivo, foco visible y navegación por teclado** (sin declarar cumplimiento integral de WCAG hasta verificar la implementación renderizada).
3. **Estados completos:** `loading`, `success`, `error`, `empty`, `unauthorized` y `not found`.
4. **Calidad técnica:** `npx tsc --noEmit`, `npm run lint`, `npm test -- --run` y `npm run test:e2e` cuando afecte flujos de UI.

## 5. Relación con Impeccable

Usar la skill `impeccable` como herramienta complementaria para **auditoría (`audit`), crítica (`critique`), refinamiento (`polish`, `clarify`, `adapt`, `harden`) y detección automática**, pero **nunca como sustituto** de las decisiones aprobadas en `DESIGN.md`, `PRODUCT.md` ni la referencia visual de Arma tu pogo. En caso de conflicto, prevalecen `docs/spec.md` (funcional), `PRODUCT.md` (producto) y `DESIGN.md` (sistema visual).
