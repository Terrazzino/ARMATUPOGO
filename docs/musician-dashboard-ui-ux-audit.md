# Auditoría UX/UI de la experiencia autenticada del músico — Fase 5A

**Fecha:** 29 de noviembre de 2026  
**Commit auditado:** `bbe5ecec92476715e5333ad5ab449e5d719b475b` (`main`)  
**Método:** dual-agent (Assessment A: revisión heurística independiente · Assessment B: auditoría técnica independiente) + inspección visual Playwright del componente real mediante fixtures aislados.  
**Estado:** auditoría; no autoriza implementación.

## 1. Resumen ejecutivo

La experiencia autenticada del músico ya posee una base funcional sólida: expresa los estados reales del negocio, aplica permisos en servidor, reutiliza modales y tabs accesibles, presenta reputación con Rock Star y ofrece acciones contextuales según el estado de cada contratación. No es necesario reemplazar esa lógica.

El problema principal es de arquitectura de información. El dashboard abre con proyectos musicales y deja postulaciones, ofertas y negociaciones debajo del primer bloque, aun cuando esas tareas tienen vencimiento e impacto operativo. Además, `MusicianEngagements` abre siempre en **Confirmadas**, por lo que una oferta pendiente puede existir sin quedar visible al ingresar.

Visualmente, el dashboard está a mitad de camino entre el sistema aprobado y estilos legacy. Conserva la marca, pero combina tokens ATP con `neutral-*`, `red-*`, `emerald-*` y `bg-black`. El resultado es legible, aunque todavía se siente como una adaptación de dashboard SaaS y no como un **Rock Editorial Workspace** propio.

La inspección Playwright confirmó dos problemas importantes:

1. La navegación autenticada produce overflow horizontal real desde `430px` hacia abajo. En `390px` el documento mide `464px`; en `320px`, `442px`. `Mi Perfil` y `Cerrar sesión` quedan parcial o totalmente fuera del viewport.
2. Al enviar vacío el formulario real de creación de proyecto, React Hook Form no muestra los mensajes inline previstos y se registra un `ZodError` no controlado. La captura conserva el formulario sin explicación visible.

No se confirmó ningún P0 bloqueante general. Se identificaron **4 P1**, **7 P2** y **4 P3**. La dirección recomendada es evolucionar el dashboard hacia un workspace operativo: navegación persistente en desktop, navegación compacta en mobile, actividad pendiente primero, proyectos en formato más denso y una sola gramática de tokens/componentes.

### Salud de diseño — heurísticas de Nielsen

| # | Heurística | Puntaje / 4 | Hallazgo clave |
|---:|---|---:|---|
| 1 | Visibilidad del estado | 3 | Badges, contadores y feedback existen; las tareas pendientes no se elevan al resumen inicial. |
| 2 | Correspondencia con el mundo real | 3 | “Fechas”, “caché”, “postulación” y voseo son correctos. |
| 3 | Control y libertad | 3 | Cancelaciones confirmadas, modales cerrables y protección de cambios; no hay undo. |
| 4 | Consistencia y estándares | 2 | Mezcla de tokens aprobados y paleta/clases legacy. |
| 5 | Prevención de errores | 2 | Hay confirmaciones críticas, pero falló el feedback de validación del proyecto. |
| 6 | Reconocimiento antes que recuerdo | 2 | Las acciones existen, pero hay que recordar revisar la pestaña Pendientes. |
| 7 | Flexibilidad y eficiencia | 1 | No hay resumen accionable ni acceso rápido a lo que requiere respuesta. |
| 8 | Estética y minimalismo | 2 | La lectura es clara, pero proyectos y espacios vacíos dominan demasiado. |
| 9 | Reconocimiento y recuperación de errores | 1 | El caso inspeccionado de formulario inválido no mostró recuperación. |
| 10 | Ayuda y documentación | 1 | Falta ayuda contextual para negociación, estados y primeros pasos. |
| **Total** |  | **20/40** | **Salud UX moderada; deuda operativa y mobile prioritaria.** |

## 2. Alcance, metodología y procedencia de la evidencia

Se revisaron `AGENTS.md`, `PRODUCT.md`, `DESIGN.md`, `docs/spec.md`, `docs/api.md`, `docs/estado-proyecto.md`, la auditoría previa, la referencia visual aprobada y las skills locales `armatupogo-ui-system` e Impeccable.

La evaluación combinó:

- lectura de arquitectura, componentes y reglas de negocio;
- recorrido heurístico independiente;
- auditoría de responsive, semántica, tokens, estados y targets táctiles;
- render real en Chromium/Playwright a `1440`, `1024`, `768`, `430`, `390`, `360` y `320px`;
- fixtures aislados con componentes reales, nombres largos, proyectos activos/inactivos, ausencia de imagen, reputación decimal, postulaciones, contratos y negociación;
- apertura de modales reales de proyecto y valoración;
- envío inválido del formulario de proyecto;
- medición de `scrollWidth`, jerarquía de headings y tamaños interactivos;
- revisión de CI y configuración Playwright.

### Clasificación de evidencia

- **Observado en navegador mediante fixture:** layout, overflow, targets, modal de proyecto, errores del formulario, modal de valoración, tabs, tabla/listado responsive y negociación expandida.
- **Analizado por código:** usuario sin proyectos, notificaciones con datos reales, loading remoto, errores de red, todos los estados históricos y permisos.
- **No inspeccionado:** ruta autenticada contra Supabase local, lector de pantalla físico, Safari/iOS, Android real, red lenta y datos productivos.

El badge circular `N` visible abajo a la izquierda en algunas capturas pertenece a Next.js en desarrollo; no forma parte del producto.

## 3. Inventario de pantallas, componentes y flujos

### Superficies

| Superficie | Implementación principal | Estado de auditoría |
|---|---|---|
| Dashboard músico | `app/dashboard/musician/page.tsx` | Código + fixture visual |
| Gestión de proyectos | `CreateProjectModal`, `EditProjectModal`, `ProjectCard` | Código + modal visual + validación |
| Cartelera autenticada | `/events`, `MusicianEventCard`, `EventParticipationPanel` | Código + tarjeta fixture |
| Postulaciones/contratos | `MusicianEngagements`, `lib/musician-engagements.ts` | Código + tabs/filas fixture |
| Negociación | `NegotiationCard`, `DeferredNegotiationCard` | Código + expansión fixture |
| Valoraciones | `RatingModal`, `RockStarRating`, `RockStarRatingSelector` | Código + modal fixture |
| Notificaciones | `NotificationBell` | Código; campana renderizada, datos no autenticados |
| Navegación | `Navbar`, `DashboardNavigation`, `LogoutButton` | Código + fixture responsive |

### Flujos reales relevados

1. Entrar al panel y reconocer reputación/proyectos.
2. Crear o editar un proyecto, gestionar imagen, redes y enlaces.
3. Buscar una fecha y postular uno de los proyectos propios.
4. Consultar confirmadas, pendientes, finalizadas o canceladas.
5. Abrir una negociación, aceptar/rechazar/contraofertar o cancelar.
6. Marcar una contratación como completada y valorar al organizador.
7. Abrir notificaciones y navegar al recurso relacionado.

No se proponen rutas nuevas. Las recomendaciones usan `/dashboard/musician`, `/events`, `/projects/[id]` y acciones ya existentes.

## 4. Arquitectura visual actual

La página usa un shell lineal: `Navbar` → `DashboardHeader` → proyectos → contrataciones → `Footer`. El contenedor operativo `.atp-container` es correcto, pero no existe una estructura de workspace que diferencie navegación global, resumen operativo y contenido de gestión.

`DashboardHeader` combina bienvenida, email, cantidad de proyectos y reputación. La información es válida, pero “3 proyectos registrados” compite con una métrica más útil: tareas pendientes reales. La reputación queda aislada a la derecha y no conduce a su detalle.

`ProjectCard variant="dashboard"` fija `max-w-[27.5rem]` y la página usa dos columnas desde `lg`. Con tres proyectos, la tercera tarjeta ocupa sólo media fila y deja una gran zona vacía. La tarjeta es compacta en alto, pero su máximo ancho y el protagonismo temprano multiplican el espacio total antes de llegar a actividad.

`MusicianEngagements` es una tabla en desktop y bloques label/valor debajo de `lg`. Esta transformación funciona, aunque en mobile cada ítem sigue mostrando demasiadas propiedades antes de la acción. La negociación se inserta como otra fila y luego renderiza una `atp-card`, creando anidamiento visual y semántico.

## 5. Fortalezas a preservar

1. **Lógica de estados centralizada.** `groupMusicianEngagements` separa confirmadas, pendientes, finalizadas y canceladas sin duplicar postulaciones vinculadas.
2. **Acciones según estado real.** `getMusicianContractActionState` evita CTAs inválidos y distingue negociar, esperar, completar y valorar.
3. **Modal compartido robusto.** `Modal` ofrece focus trap, retorno de foco, bloqueo de scroll, Escape, protección por `busy` y confirmación por `dirty`.
4. **Tabs accesibles.** `TabList` implementa `ArrowLeft/Right`, `Home`, `End`, `aria-controls` y roving `tabIndex`.
5. **Sistema Rock Star.** Reputación decimal, ausencia de valoraciones y selector interactivo forman una identidad propia y reutilizable.
6. **Estados con texto e icono.** `StatusBadge` no depende sólo del color y mapea los estados funcionales aprobados.
7. **Datos reales, no métricas inventadas.** Todo resumen visible se deriva de proyectos, contratos, postulaciones o valoraciones existentes.

## 6. Problemas UX/UI con evidencia

### P1 — Navegación autenticada rota en mobile

- **Pantalla:** todas las superficies autenticadas con `Navbar variant="dashboard"`.
- **Archivos:** `components/shared/Navbar.tsx`, `components/shared/DashboardNavigation.tsx:19-21`.
- **Evidencia:** overflow del documento en `430px` (`477px`), `390px` (`464px`), `360px` (`455px`) y `320px` (`442px`). `Cerrar sesión` termina fuera del viewport; a `320px` también se recorta `Mi Perfil`.
- **Impacto:** navegación y salida de cuenta parcialmente inaccesibles, scroll horizontal no esperado y wordmark partido en tres líneas.
- **Solución:** shell autenticado responsive; sidebar en desktop, header compacto y menú/bottom navigation mobile con targets de 44px.
- **Prioridad:** P1.

### P1 — Validación de proyecto sin recuperación visible

- **Pantalla:** crear/editar proyecto.
- **Archivo:** `components/projects/CreateProjectModal.tsx:47`.
- **Evidencia:** al enviar nombre y género vacíos, no aparecen los mensajes inline previstos; el servidor de desarrollo registra un `ZodError` no controlado. Captura `desktop-create-project-errors.png`.
- **Impacto:** el usuario no sabe por qué no avanza; incumple los estados de error obligatorios.
- **Solución:** revisar compatibilidad/contrato `zodResolver` + Zod 4 y añadir una prueba de integración que verifique mensajes, `aria-invalid` y conservación de datos.
- **Prioridad:** P1.

### P1 — Las tareas pendientes no gobiernan el dashboard

- **Pantalla:** dashboard principal.
- **Archivos:** `app/dashboard/musician/page.tsx:55-94`, `components/contracts/MusicianEngagements.tsx:103`.
- **Evidencia:** proyectos aparecen antes de fechas/contrataciones; la pestaña inicial siempre es `confirmed` aunque haya pendientes.
- **Impacto:** una oferta o negociación puede pasar inadvertida.
- **Solución:** resumen “Requiere tu atención” con conteos reales, actividad antes de proyectos y acceso directo a Pendientes. No cambiar reglas ni inventar estados.
- **Prioridad:** P1.

### P1 — Targets táctiles y semántica operativa insuficientes

- **Pantalla:** navegación, tarjetas y contrataciones.
- **Archivos:** `DashboardNavigation.tsx:19-21`, `NotificationBell.tsx:161`, `ProjectCard.tsx:143-146`, `MusicianEngagements.tsx:284-471`.
- **Evidencia:** varios controles miden entre 36 y 40px; el mínimo aprobado es 44px en mobile. La tabla ARIA usa wrappers `div`/`rowgroup` irregulares y paneles expandidos como filas.
- **Impacto:** peor uso táctil y anuncio potencialmente impredecible con lector de pantalla.
- **Solución:** targets ≥44px en mobile y elegir un único modelo semántico: tabla real en desktop + lista/card accesible en mobile, o lista estructurada en ambos.
- **Prioridad:** P1.

### P2 — Divergencia sistemática de tokens

- **Pantalla:** header, proyectos, actividad y notificaciones.
- **Archivos:** `DashboardHeader.tsx`, `DashboardSectionHeader.tsx`, `ProjectCard.tsx:97-146`, `MusicianEngagements.tsx:141-471`, `NotificationBell.tsx:161-242`.
- **Evidencia:** `neutral-*`, `red-*`, `emerald-*`, `white` y `bg-black` conviven con tokens ATP.
- **Impacto:** inconsistencias de marca, contraste difícil de garantizar y mayor costo de mantenimiento.
- **Solución:** migrar incrementalmente a `canvas`, `surface*`, `border*`, `foreground*`, `signal-red` y tokens semánticos.
- **Prioridad:** P2.

### P2 — Proyectos sobredimensionados y placeholder legacy

- **Pantalla:** “Mis proyectos musicales”.
- **Archivo:** `components/projects/ProjectCard.tsx:96-111`.
- **Evidencia:** `max-w-[27.5rem]`, tercera tarjeta aislada y placeholder tipográfico “Sin imagen del proyecto” distinto de `EditorialProjectVisual`/`project-placeholder.webp`.
- **Impacto:** espacio desaprovechado y ruptura con el rediseño público.
- **Solución:** ficha horizontal más densa, sin máximo arbitrario dentro de la grilla, y reutilizar `EditorialProjectVisual` en variante dashboard.
- **Prioridad:** P2.

### P2 — Estado activo/inactivo no usa la primitiva oficial

- **Pantalla:** proyecto dashboard.
- **Archivo:** `ProjectCard.tsx:126-138`.
- **Evidencia:** caracteres `●`/`○` y colores directos, en lugar de `StatusBadge`.
- **Impacto:** sistema paralelo de estados y copy menos consistente.
- **Solución:** extender `StatusBadge` sólo con las presentaciones necesarias para activo/inactivo.
- **Prioridad:** P2.

### P2 — Empty states de actividad sin salida útil

- **Pantalla:** tabs de contrataciones.
- **Archivo:** `MusicianEngagements.tsx:132-139`.
- **Evidencia:** sólo se muestra un `h3`.
- **Impacto:** callejón sin salida para un músico nuevo.
- **Solución:** descripción breve y CTA real cuando aplique, por ejemplo `/events` desde Pendientes/Confirmadas vacías.
- **Prioridad:** P2.

### P2 — Notificaciones ocultan fallos

- **Pantalla:** campana/desplegable.
- **Archivo:** `NotificationBell.tsx:54-76`, `:122-146`.
- **Evidencia:** errores de conteo/carga se silencian; no hay estado recuperable ni `Reintentar`.
- **Impacto:** una bandeja vacía puede significar “sin notificaciones” o “falló la carga”.
- **Solución:** estado `error`, retry, retorno de foco y ancho `min(calc(100vw - 2rem), 24rem)`.
- **Prioridad:** P2.

### P2 — Datos operativos sin `Geist Mono`

- **Pantalla:** contrataciones.
- **Archivo:** `MusicianEngagements.tsx:206-270`.
- **Evidencia:** fecha y monto usan `font-bold`/`emerald`, no `atp-mono tabular-nums`.
- **Impacto:** peor escaneo y desalineación con el sistema aprobado.
- **Solución:** formateadores y tipografía mono compartida para fecha, hora, monto y contadores.
- **Prioridad:** P2.

### P2 — Negociación anidada dentro de tabla/card

- **Pantalla:** Pendientes → Ver negociación.
- **Archivos:** `MusicianEngagements.tsx:317-321`, `NegotiationCard.tsx`.
- **Evidencia:** fila → panel negro → `atp-card` → subpanel de oferta.
- **Impacto:** densidad irregular, recorrido vertical excesivo y semántica frágil.
- **Solución:** drawer desktop y panel/bottom sheet mobile, o panel inline plano sin card anidada.
- **Prioridad:** P2.

### P3 — Capitalización y microcopy inconsistentes

- “Mis Proyectos Musicales”, “Crear Proyecto Musical” y labels mezclan Title Case con sentence case.
- “Monto pactado: Sin acuerdo” también se usa para una postulación que todavía no negocia.
- El input nativo de archivo puede aparecer en inglés (`Choose File / No file chosen`).
- La tab “Canceladas” representa un subconjunto específico de cancelaciones por organizador y puede sugerir un historial más amplio.

## 7. Evidencia visual

Todas las imágenes siguientes son **fixtures aislados con componentes reales**. No representan datos productivos ni una sesión real.

### Dashboard compuesto

- [Desktop 1440](design/audits/musician-dashboard/desktop-1440.png)
- [Laptop 1024](design/audits/musician-dashboard/laptop-1024.png)
- [Tablet 768](design/audits/musician-dashboard/tablet-768.png)
- [Mobile 430](design/audits/musician-dashboard/mobile-430.png)
- [Mobile 390](design/audits/musician-dashboard/mobile-390.png)
- [Mobile 360](design/audits/musician-dashboard/mobile-360.png)
- [Mobile 320](design/audits/musician-dashboard/mobile-320.png)

### Estados y componentes

- [Negociación expandida desktop](design/audits/musician-dashboard/desktop-negotiation-expanded.png)
- [Negociación expandida mobile](design/audits/musician-dashboard/mobile-390-negotiation-expanded.png)
- [Crear proyecto desktop](design/audits/musician-dashboard/desktop-create-project-modal.png)
- [Crear proyecto mobile](design/audits/musician-dashboard/mobile-390-create-project-modal.png)
- [Validación fallida sin mensajes](design/audits/musician-dashboard/desktop-create-project-errors.png)
- [Modal de valoración](design/audits/musician-dashboard/desktop-rating-modal.png)
- [Métricas Playwright](design/audits/musician-dashboard/metrics.json)

## 8. Evaluación por pantalla

Escala: 1 = deficiente, 10 = excelente. Sólo se puntúan superficies inspeccionadas por código o fixture.

### Identidad, jerarquía, composición, usabilidad, consistencia y densidad

| Superficie | Identidad | Jerarquía | Composición | Usabilidad | Consistencia | Densidad |
|---|---:|---:|---:|---:|---:|---:|
| Dashboard principal | 6 | 4 | 5 | 5 | 5 | 5 |
| Gestión de proyectos | 6 | 6 | 6 | 4 | 5 | 5 |
| Búsqueda de fechas | 8 | 7 | 7 | 7 | 8 | 7 |
| Contratos/postulaciones | 6 | 5 | 6 | 6 | 5 | 7 |
| Negociación | 6 | 7 | 5 | 7 | 6 | 5 |
| Valoraciones/reputación | 9 | 7 | 7 | 8 | 9 | 8 |
| Notificaciones/nav | 5 | 5 | 4 | 4 | 4 | 6 |

### Responsive, accesibilidad, estados, descubrimiento, reutilización y complejidad

| Superficie | Responsive | Accesibilidad | Estados | Descubrimiento | Reutilización | Simplicidad técnica |
|---|---:|---:|---:|---:|---:|---:|
| Dashboard principal | 4 | 6 | 6 | 4 | 7 | 8 |
| Gestión de proyectos | 7 | 5 | 4 | 7 | 8 | 7 |
| Búsqueda de fechas | 8 | 7 | 8 | 8 | 8 | 7 |
| Contratos/postulaciones | 6 | 5 | 8 | 5 | 7 | 6 |
| Negociación | 6 | 7 | 8 | 7 | 8 | 6 |
| Valoraciones/reputación | 8 | 8 | 8 | 7 | 9 | 8 |
| Notificaciones/nav | 2 | 5 | 4 | 6 | 6 | 7 |

## 9. Responsive y accesibilidad

### Responsive confirmado

- Sin overflow global en `768`, `1024` y `1440px`.
- Overflow global desde `430px` hacia abajo, causado principalmente por la navegación autenticada, no por las tabs.
- Las tabs usan scroll horizontal deliberado; es correcto, pero necesitan conservar un indicador de continuidad.
- Las tarjetas de proyecto caben en `320px`, aunque títulos/descripciones se truncan agresivamente.
- La tabla pasa a bloques legibles, pero cada fila es demasiado larga y la acción queda tarde.
- El modal cabe en `390px` y mantiene footer visible; debe validarse con teclado virtual real.

### Accesibilidad

- Base positiva: headings coherentes, labels, `aria-invalid`, `aria-describedby`, focus trap, retorno de foco, tabs con teclado, `aria-busy` y estados con texto.
- Pendiente/P1: targets de 36–40px en mobile.
- Pendiente/P1: validación visual/ARIA no funciona en el caso vacío inspeccionado.
- Pendiente/P1: tabla ARIA con jerarquía irregular.
- Pendiente/P2: `NotificationBell` usa SVG manual y estilos legacy, silencia errores y no demuestra focus management completo.
- No se declara cumplimiento WCAG integral: faltó lector de pantalla, zoom 200% real y dispositivos físicos.

## 10. Priorización consolidada

### P0 — Bloqueantes

No se confirmó un P0 general en esta auditoría.

### P1 — Antes del rediseño/entrega

1. Corregir navegación autenticada y overflow mobile.
2. Reparar feedback de validación Zod/RHF en proyecto y cubrirlo con test.
3. Elevar tareas pendientes por encima de proyectos.
4. Normalizar targets táctiles y semántica de contrataciones.

### P2 — Primera iteración de Rock Editorial Workspace

1. Migrar tokens legacy.
2. Compactar `ProjectCard dashboard` y unificar placeholder/estado.
3. Mejorar empty states.
4. Hacer recuperables los errores de notificaciones.
5. Usar mono/tabular nums.
6. Aplanar negociación.
7. Reforzar jerarquía mobile de filas.

### P3 — Refinamiento

1. Sentence case y voseo consistente.
2. Copy contextual de montos/cancelaciones.
3. Localización del upload nativo.
4. Señales sutiles de scroll en tabs.

## 11. Alternativas de navegación autenticada

### A. Sidebar desktop + navegación compacta mobile — recomendada

**Desktop (`≥1024px`):** rail de 240–264px con marca compacta, Inicio, Buscar fechas, Proyectos/actividad dentro del panel, campana y cuenta.  
**Mobile:** header con logo, campana y cuenta; bottom navigation de hasta cuatro destinos reales: Panel, Buscar fechas, Actividad (ancla/tab del panel) y Cuenta.

- Ventajas: ubicación persistente, escala al organizador y libera el header.
- Desventajas: requiere un `AuthenticatedShell` compartido y adaptación de layout.
- Compatibilidad organizador: alta; cambia Buscar fechas por Buscar bandas y reutiliza Panel/Actividad/Cuenta.
- Riesgo: no convertir cada sección interna en una ruta ficticia; usar anchors/tabs hasta que exista una necesidad funcional aprobada.

### B. Navbar autenticado mejorado

Mantener top bar, ocultar wordmark largo y mover cuenta/logout a un menú en mobile.

- Ventajas: menor costo y cambio incremental.
- Desventajas: escala peor cuando se sumen más tareas; sigue compitiendo verticalmente con el dashboard.
- Compatibilidad organizador: media.

### C. Header global + subnav contextual horizontal

Top bar con marca/cuenta y debajo una barra sticky con Panel, Buscar, Actividad y Proyectos.

- Ventajas: patrón familiar y sin sidebar permanente.
- Desventajas: consume altura mobile y puede repetir el problema de tabs desbordadas.
- Compatibilidad organizador: alta si la taxonomía se mantiene.

**Decisión recomendada:** A, implementada primero como shell compartido sin crear rutas nuevas. B es una mitigación válida si el presupuesto de Fase 5B es acotado.

## 12. Propuesta visual: Rock Editorial Workspace

El registro debe conservar carbón, crema, rojo, Bebas/Geist/Mono y Rock Star, pero reducir el volumen promocional.

- Fondo `canvas`, paneles `surface`, una sola elevación y divisores estructurales.
- Geist para controles y cuerpo; Bebas Neue sólo en títulos de sección compactos; Geist Mono para fechas, horas, montos y contadores.
- Rojo sólo para acción primaria, selección y señales; estados mediante tokens semánticos.
- Nada de papeles rasgados, grano, fotos hero o titulares Barlow gigantes en el workspace.
- Imágenes de proyectos como anclas pequeñas, no como protagonistas.
- Densidad mayor: filas de 64–88px desktop y disclosures mobile.
- Una única acción primaria por región.
- Primer viewport responde: “qué requiere atención”, “cuál es mi próxima fecha” y “cómo busco oportunidades”.

## 13. Wireframes conceptuales

### Desktop

```text
┌───────────────┬──────────────────────────────────────────────────────────┐
│ ARMA TU POGO  │ Hola, Lucía                       [Buscar fechas] [🔔][⌄]│
│               ├──────────────────────────────────────────────────────────┤
│ ● Panel       │ REQUIERE TU ATENCIÓN                                      │
│   Buscar      │ [2 pendientes] [1 oferta recibida] [Ver actividad →]      │
│   Actividad   ├─────────────────────────────────────┬────────────────────┤
│   Proyectos   │ PRÓXIMAS FECHAS / ACTIVIDAD         │ TUS PROYECTOS      │
│               │ 14 MAR  Festival del Río  NEGOCIANDO│ [img] Satélites    │
│               │ 07 FEB  Noche emergente  ACORDADO   │ [img] Frecuencia   │
│               │ [Confirmadas][Pendientes][Historial]│ [Gestionar todos]  │
│               ├─────────────────────────────────────┼────────────────────┤
│               │ OPORTUNIDADES                       │ REPUTACIÓN         │
│               │ Buscar por ciudad/fecha             │ ★ 4,7 · 18         │
└───────────────┴─────────────────────────────────────┴────────────────────┘
```

### Mobile

```text
┌──────────────────────────────┐
│ [logo] Panel músico   [🔔][⌄]│
├──────────────────────────────┤
│ Hola, Lucía                  │
│ ★ 4,7 · 18 valoraciones      │
│ [ Buscar fechas ]            │
├──────────────────────────────┤
│ REQUIERE TU ATENCIÓN     (2) │
│ Festival del Río             │
│ Oferta recibida · $165.000   │
│ [Responder oferta]           │
├──────────────────────────────┤
│ PRÓXIMA FECHA                │
│ 07 FEB · Distrito Siete      │
├──────────────────────────────┤
│ PROYECTOS ACTIVOS        (2) │
│ [img] Satélites    [Editar]  │
│ [img] Frecuencia   [Editar]  │
├──────────────────────────────┤
│ Panel · Buscar · Actividad · ☰│
└──────────────────────────────┘
```

## 14. Componentes compartidos propuestos

### Evolucionar y compartir con organizador

| Actual | Evolución propuesta | Motivo |
|---|---|---|
| `Navbar` + `DashboardNavigation` | `AuthenticatedShell` + `WorkspaceNavigation` | Resolver responsive y ubicación una vez. |
| `DashboardHeader` | `WorkspaceHeader` | Header compacto con CTA y resumen real. |
| `DashboardSectionHeader` | Mantener/ajustar tokens | Ya cumple una función clara. |
| `DashboardEmptyState` + `EmptyState` | Consolidar en `EmptyState` con variantes | Evitar wrapper sin valor. |
| `ProjectCard dashboard` | Variante operativa reutilizando `EditorialProjectVisual` | Unificar imagen/placeholder sin copiar estética pública. |
| `Tabs` | Mantener | Base accesible correcta. |
| `StatusBadge` | Extender sólo con estados necesarios | Unificar activo/inactivo y negocio. |
| `Modal`, `Button`, `FormField`, `Skeleton` | Mantener | Primitivas sólidas. |
| `NotificationBell` | `NotificationMenu` tokenizado y recuperable | Compartido por roles. |
| `RockStarRating*` | Mantener | Sistema distintivo y accesible. |

### Mantener específicos del músico

- `MusicianEngagements` y su agrupación.
- `MusicianEventCard`.
- `EventParticipationPanel` para postulación.
- selección del proyecto propio al postular.
- acciones “marcar completada” y “valorar organizador” según permisos.

### Evitar

- una abstracción universal de tablas antes de resolver la semántica real;
- duplicar `AuthenticatedShell` por rol;
- convertir cada tab en una ruta nueva sin requisito;
- crear métricas no derivadas de datos existentes.

## 15. Roadmap incremental

### Etapa 1 — Correcciones de riesgo

1. Reparar navegación mobile/overflow y targets.
2. Reparar validación RHF/Zod y agregar pruebas.
3. Hacer visible/reintentable el error de notificaciones.
4. Validar tabla con lector de pantalla o migrar semántica.

### Etapa 2 — Shell autenticado

1. Crear shell compartido músico/organizador.
2. Implementar alternativa A o mitigación B aprobada.
3. Preservar rutas y permisos.
4. Añadir Playwright responsive en 320/390/768/1024/1440.

### Etapa 3 — Dashboard activity-first

1. Resumen de pendientes derivado de `groups.pending`.
2. Reordenar actividad antes de proyectos.
3. Mostrar próxima confirmada con datos existentes.
4. Mantener reputación como bloque compacto.

### Etapa 4 — Componentes operativos

1. Compactar proyecto dashboard.
2. Aplanar negociación.
3. Mejorar empty/loading/error.
4. Migrar tokens y mono numérico.

### Etapa 5 — Hardening

1. Teclado, lector de pantalla y zoom 200%.
2. Dispositivos reales iOS/Android.
3. E2E de todos los estados de músico.
4. Regresión visual y revisión cruzada con organizador.

Cada etapa debe detenerse para revisión antes de continuar, según `AGENTS.md`.

## 16. Riesgos técnicos y funcionales

- Reordenar UI no debe alterar queries, estados ni autorización.
- Un “resumen pendiente” debe derivarse de datos ya cargados; evitar nuevas consultas N+1.
- Sidebar/bottom nav no debe inventar secciones o exponer acciones de otro rol.
- Drawer de negociación debe conservar permisos y transacciones actuales.
- Cambiar tabla a lista puede romper selectores E2E; actualizar pruebas por rol y no debilitarlas.
- Consolidar tokens puede modificar contraste; verificar render, no asumirlo.
- Deferred components producen estados de carga visibles; el rediseño debe mantenerlos.
- Formularios con imágenes deben conservar límites, ownership y protección de cambios.

## 17. CI, Playwright y estado del proyecto

El workflow `.github/workflows/ci.yml` contiene dos jobs: `Verify (Typecheck, Lint, Vitest)` y `Playwright E2E`, ambos con Supabase local aislado en CI.

Para el commit auditado, el run de GitHub Actions `46329692366` finalizó exitosamente el **29/11/2026 a las 21:37 (America/Buenos_Aires)**. Ambos jobs quedaron verdes. El run anterior había fallado, pero no corresponde atribuir ese fallo a esta auditoría.

Localmente:

- `.env.e2e` no existe;
- Docker no está instalado;
- no había Supabase local en `54321/54322`;
- se instaló únicamente el navegador administrado por Playwright, sin dependencia nueva en `package.json`;
- no se ejecutó la suite E2E contra `.env` ni contra producción;
- las capturas se obtuvieron con URLs de servicios locales falsas/inactivas y fixtures de UI.

## 18. Limitaciones

1. No se inspeccionó una sesión autenticada real porque faltaba el entorno E2E local seguro.
2. Los fixtures no validan persistencia, latencia, polling ni errores reales de Supabase.
3. No se crearon usuarios, proyectos o contratos en producción.
4. Algunos estados se analizaron sólo por código: sin proyectos, notificaciones con datos, carga remota, cancelaciones históricas y unauthorized.
5. No se verificaron Safari, Firefox, iOS, Android, teclado virtual ni dispositivos físicos.
6. No se ejecutó lector de pantalla; la semántica ARIA se considera riesgo hasta probar NVDA/VoiceOver.
7. El detector automático de Impeccable fue intentado, pero no devolvió JSON antes de ser interrumpido; no se declara “scan limpio”.
8. El cargador de contexto de Impeccable interpretó `/dashboard/musician` como raíz de filesystem y reportó falsamente que faltaban `PRODUCT.md` y `DESIGN.md`; ambos documentos sí existen y fueron leídos directamente.

## 19. Recomendación final

Aprobar conceptualmente **Rock Editorial Workspace** como evolución, no como reemplazo del sistema actual. La primera implementación debería resolver navegación, validación y prioridad operativa antes de refinar estética. Después, construir el shell compartido y migrar componentes por etapas, preservando la lógica de negocio existente.

El dashboard ideal no necesita más decoración. Necesita que un músico entienda en cinco segundos qué requiere su atención, cuál es su próxima fecha y cómo encontrar la siguiente oportunidad.
