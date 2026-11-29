# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Músicos y organizadores, con la misma prioridad** (núcleo del marketplace). Cuando sus necesidades choquen, ninguno se subordina por defecto.
  - **Músico:** representa uno o varios proyectos musicales (banda, solista, dúo, tributo). Busca fechas, postula proyectos, negocia cachés, gestiona su disponibilidad y valora organizadores.
  - **Organizador:** persona o entidad que arma recitales. Publica eventos, recibe postulaciones, selecciona proyectos directamente, negocia y valora proyectos.
- **Público (secundario):** no necesita cuenta. Consulta la cartelera, el detalle público de eventos (incluyendo precio informativo de entrada y artistas confirmados), los perfiles públicos de proyectos musicales y enlaces externos. No accede al caché ofrecido ni a la capacidad/cupos operativos de contratación de eventos (reservados a músicos autenticados y al organizador propietario), ni al caché orientativo de proyectos musicales (reservado a organizadores autenticados y al músico propietario del proyecto).
- Una cuenta tiene un único rol (`MUSICO` u `ORGANIZADOR`), elegido en el registro y no modificable durante el MVP.

## Product Purpose

Centralizar la oferta y demanda de músicos para eventos de la escena independiente. Su mercado inicial es **Rosario y Gran Rosario**, con foco en **rock y géneros musicales afines**. Hoy músicos y organizadores se encuentran por redes, contactos o publicaciones aisladas, y la información sobre fechas, cachés, disponibilidad, negociaciones y reputación queda dispersa. El éxito es que una fecha pase de publicada a acordada (y luego valorada) dentro de la plataforma, con reglas claras y trazables.

Aunque su origen es académico (materia Metodologías de Desarrollo Web), la calidad visual y funcional debe aspirar a la de un producto comercial real. `docs/spec.md` es la fuente de verdad funcional.

## Positioning

Un marketplace con flujo de contratación explícito y auditable: postulación o selección directa → negociación por ofertas y contraofertas (una sola propuesta vigente) → acuerdo → finalización → valoración mutua que construye reputación. Valida disponibilidad horaria del músico y cupos del evento en el servidor.

## Operating Context

- Flujo principal: publicar evento → postular / seleccionar → contratación `NEGOCIANDO` → ofertas → `ACORDADO` → `COMPLETADO` o `CANCELADO` → valoraciones.
- **Áreas privadas de gestión** (`/dashboard/musician`, `/dashboard/organizer`) con notificaciones internas persistentes: deben priorizar la claridad, la eficiencia y la facilidad de uso.
- **Páginas públicas** (cartelera en `/` con búsqueda por texto, ciudad y paginación; listados públicos de eventos y artistas): pueden adoptar una identidad más expresiva y editorial sin resignar legibilidad.
- Uso en mobile, tablet y desktop; idioma español de Argentina con voseo, montos en pesos argentinos enteros.

## Capabilities and Constraints

- Entidades: Usuario, Proyecto Musical (baja lógica), Evento (`PUBLICADO` / `CANCELADO`; próximo / en curso / finalizado inferidos por fecha), Postulación, Contratación, Oferta, Valoración (1–5), Entrada (única `GENERAL`, precio informativo; `0` = gratuita).
- No procesa pagos, no vende entradas, no tiene chat general, ni app móvil, ni recomendaciones por IA, ni integraciones automáticas con redes (ver `docs/spec.md` §22 y `AGENTS.md` §33).
- Stack existente: Next.js App Router, React, TypeScript, Tailwind CSS v4, Prisma + PostgreSQL, Supabase Auth y Storage, Zod, React Hook Form, Vercel.
- Estados de UI obligatorios: loading, success, error, empty, unauthorized, not found. Mensajes de error comprensibles, sin datos sensibles.
- Páginas públicas con SEO (títulos, descriptions, Open Graph); privadas sin indexación.

## Brand Commitments

- Nombre: **Arma tu pogo** (antes "Backstage" en etapas tempranas).
- Logo vinculante: `public/branding/arma-tu-pogo-logo.png` (y `arma-tu-pogo-logo.optimized.webp`).
- Lenguaje del producto: **español de Argentina con voseo**.
- Atributos del producto: **autenticidad, energía, pertenencia a la comunidad musical, cercanía, profesionalismo y confianza**.
- Identidad rockera: debe sentirse auténtica y propia de la escena, evitando clichés visuales, excesos decorativos y cualquier decisión que perjudique la usabilidad (`AGENTS.md` §17).
- El sistema oficial de puntuaciones utiliza la estrella vectorial **Rock Star** (`public/branding/editorial/rating-star.svg`), mientras que la ilustración serigráfica de la mano rockera (`valoracion-256.webp`) se conserva como recurso de marca para estados vacíos o confirmaciones.

## Evidence on Hand

- Assets: `public/branding/` (logo, `armatu-pogo-black-amp-mesh` como textura, ilustraciones Calendario, Contrato, Postulaciones, Valoración).
- Contenido real: solo el que cargan los usuarios (proyectos, eventos, valoraciones).
- **No existen** y no deben inventarse: testimonios, clientes, estadísticas, premios, certificaciones, asociaciones, precios u horarios comerciales. Usar placeholders claramente identificables.

## Product Principles

1. **Equidad entre las partes:** músicos y organizadores ven el mismo estado de la negociación y tienen el mismo peso en la interfaz.
2. **Claridad del estado por sobre todo:** cada postulación, contratación y oferta debe dejar claro en qué estado está y qué acción corresponde a quién.
3. **Confianza verificable:** reputación y acuerdos surgen de historial real; nada se fabrica.
4. **Alcance acotado:** el producto registra acuerdos; el dinero y las entradas ocurren fuera.
5. **Explicable y de calidad comercial:** soluciones simples y mantenibles que un estudiante pueda defender, con estándar visual y funcional de producto comercial real.

## Accessibility & Inclusion

HTML semántico, labels, alt text, navegación por teclado, focus visible, contraste adecuado y nunca el color como único indicador de estado (`AGENTS.md` §19, `docs/spec.md` §20).
