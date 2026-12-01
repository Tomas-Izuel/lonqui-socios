# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 en un monorepo (`apps/web` + `packages/core`), decidido por Tomás (2026-11-24, ver `docs/pipelines/2026-11-24-app-socios/00-architecture.md`, D2 y D7). Es web móvil hoy y se migra a Expo (React Native) más adelante: la lógica y los tipos viven en `packages/core`, sin depender del framework web. Repo git propio, separado del backoffice.

## Users

Los socios del Club Social y Deportivo Naranja y Blanco, desde su propio celular. Tres perfiles confirmados por Tomás (2026-11-24):

- **Madre, padre o tutor de menores.** Paga por los hijos, ve la deuda de todo el grupo familiar, lleva al chico a la cancha y muestra el QR. Gente de todas las edades y sin formación técnica. Es el **responsable del grupo familiar**: gestiona pagos de deuda y suscripciones de cada integrante, cada uno como un proceso aparte.
- **Socio adulto que juega.** Ve su cuota, la paga o la tiene en débito automático, muestra el QR al llegar y mira su racha.
- **Adolescente con su propio celular.** Muestra el QR y mira sus asistencias; el pago lo hace un adulto.

El socio histórico no practicante (unos 25) usa la app poco y no fue marcado como perfil de diseño. Quien abre la app lo hace casi siempre con un propósito inmediato: mostrar el QR en la puerta, o saber si debe.

## Product Purpose

Que el socio resuelva desde el celular lo que hoy resuelve en persona o con un mensaje a la Comisión: saber si está al día (él y su grupo familiar), pagar lo que debe o suscribirse al débito mensual de la cuota, mostrar el QR de ingreso y ver los días que vino. La cuenta se vincula con el socio del padrón del backoffice, que es la única fuente de verdad: la app lee y escribe sobre el mismo modelo, nunca sobre una copia. Éxito: el socio entra, hace lo que vino a hacer en pocos toques y no le escribe a nadie.

## Positioning

La app **propia del club**, atada a su padrón real y a su cuota: no una app genérica de gimnasios o de pagos. Es la cara para el socio de un sistema que la Comisión ya usa a diario.

## Operating Context

- Se usa de parado, en la puerta de la cancha o en la calle, muchas veces al sol y con una mano. Conexión del celular; sin modo offline.
- **Ingreso por invitación**: primer ingreso por un enlace de WhatsApp (`wa.me`) con token de vida corta (72 h) o por un QR que la Comisión muestra en la sede (15 min). Para volver a entrar si se cierra la sesión: código por email, o un enlace que la Comisión emite. Contraseña como alternativa opcional. La sesión no vence: solo la cierra "Cerrar sesión".
- **Regla de pagos**: la suscripción se encarga de la cuota mensual; la deuda se cancela con pagos únicos (Mercado Pago o efectivo en el club). **El débito automático de la suscripción lo cobra Mobbex, no Mercado Pago** (Tomás, 2026-11-24); si no hay deuda, solo prevalece la suscripción y no se permite un pago manual. La suscripción no cancela la deuda anterior. Si un mes ya se pagó a mano, se reembolsa el débito automático de ese mes.
- **Asistencia**: el QR lo genera la app y lo lee el panel del backoffice; marca el ingreso, la última asistencia y la clase. Cada categoría tiene horarios (por ejemplo lunes, miércoles y viernes a las 20:00) y de ahí salen las rachas. El QR es de vida corta y se renueva solo mientras la pantalla está abierta.
- Datos de menores: la app nunca muestra ni guarda más de lo que el socio necesita ver, y nada de esto se loguea.

## Capabilities and Constraints

Alcance de la app (decidido, ver pipeline):

- Registro por invitación e inicio de sesión persistente; pedido de acceso para quien no tiene invitación (pasa por Revisión en el backoffice).
- Estado de cuenta propio y del grupo familiar, desagregado: al día, debe, saldo a favor.
- Pago de deuda con Mercado Pago y suscripción al débito mensual **con Mobbex** (por socio, gestionados por el responsable del grupo).
- QR de ingreso y vista amigable de los días que vino, con racha.
- Cambio de algunos datos propios, contraseña y cerrar sesión.

Navegación decidida por Tomás (2026-11-24): **tres destinos**, Inicio · QR · Perfil, con el QR al centro. Inicio contiene la racha y los días que vino, y las cuotas (estado de cuenta del socio y del grupo, pago de deuda), cada uno con su detalle. Perfil contiene los datos, las suscripciones, la contraseña y cerrar sesión.

Pendientes que **no** se inventan: factura C ante ARCA (por ahora los pagos de Mercado Pago no emiten factura); la cuenta de Mercado Pago del club y las credenciales de prueba; **la cuenta de Mobbex del club (todavía no existe) y sus credenciales de prueba**; qué horarios tiene cada categoría (los carga la Comisión); si la Comisión confirma el adicional de la app y los horarios; el escudo real del club (hoy hay un placeholder `NB`).

Datos de muestra: mientras no esté la lógica (S3 en adelante), las pantallas se construyen con datos sintéticos, claramente falsos, detrás de una capa de datos que se reemplaza por las RPC `portal_*`.

## Brand Commitments

- **Naranja y blanco**, los colores del club. Escudo del club donde corresponda; es la app del club, el desarrollador no firma la interfaz.
- Tono: claro, directo, español rioplatense. Para un padre en la puerta de la cancha: sin jerga ("Pagar lo que debo", no "Liquidar saldo").
- La historia es sagrada: nada sugiere que un pago o un socio se puedan "borrar".
- Pedido explícito de Tomás (2026-11-24), vinculante: UX clara y moderna, **mucho más pulida que el backoffice**; barra de navegación inferior flotante tipo píldora con el QR al centro, donde el texto aparece solo en el ítem seleccionado y el QR (ítem central) abre directo el QR de ingreso; **los íconos son los del backoffice** (lucide); animaciones lindas y profesionales; y un **modo de animaciones reducidas para celulares viejos**. Imagen de referencia de la barra: `.impeccable/references/nav-pill-reference.png`.

## Evidence on Hand

- Pipeline de la app: `docs/pipelines/2026-11-24-app-socios/` (arquitectura, tareas, contratos, spikes y reviews). Los flujos de ingreso, pago y QR están en §6 de `00-architecture.md`.
- El backoffice en producción como referencia de dominio y de íconos (`../backoffice-lonqui`, `DESIGN.md`).
- `../backoffice-lonqui/public/escudo.png` y `Logo.png` (a confirmar cuál es el escudo definitivo).
- No hay testimonios, métricas de uso, cifras de socios activos de la app ni horarios reales cargados: no se fabrican.

## Product Principles

1. **Una pregunta, un toque.** "¿Debo algo?" y "mostrar mi QR" se resuelven sin navegar: el QR está a un toque desde cualquier pantalla, y el estado de cuenta es lo primero de Inicio.
2. **Lo que debés y lo que ya está cubierto se leen distinto.** El responsable del grupo ve qué debe cada integrante y qué cubre un débito automático, sin sumar de cabeza.
3. **El QR tiene que funcionar rápido y sin explicación.** Brillo, tamaño y contraste pensados para escanearse bajo el sol, y estados claros cuando vence o se renueva.
4. **Pulida no es lenta.** Cada animación gana su lugar y hay un modo reducido real para celulares viejos: la experiencia no depende del movimiento.
5. **Nada se borra ni se esconde.** Las cuotas, pagos y asistencias son historia del club; la app solo la muestra.

## Accessibility & Inclusion

- WCAG 2.2 AA; contraste medido, con el naranja institucional ajustado para texto (como en el backoffice).
- Targets de 44px como mínimo; una mano, 390px; se lee al sol.
- Lenguaje llano, para usuarios de todas las edades y sin formación técnica.
- **Movimiento reducido en dos niveles**: respeta `prefers-reduced-motion` del sistema y ofrece una opción propia en la app (para celulares viejos que no declaran la preferencia pero van lentos). Ninguna información depende de una animación.
