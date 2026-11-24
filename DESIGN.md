---
name: Lonqui Socios
description: La app del socio del Club Naranja y Blanco, en monocromo con un solo acento, el naranja del club.
colors:
  ground: "#FAFAFA"
  surface: "#FFFFFF"
  line: "#E7E7E4"
  line-strong: "#8A8A85"
  hover: "#F4F4F2"
  ink: "#111111"
  ink-soft: "#5E5E5A"
  accent: "#F26A1B"
  accent-hover: "#E85F10"
  accent-active: "#DB560A"
  accent-text: "#C2410C"
  graphite: "#111111"
  graphite-soft: "#B4B4AF"
  backdrop: "#EDEDEA"
  avatar-fill: "#EFEFEC"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "40px"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  stat:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "-0.02em"
  section:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1
rounded:
  control: "999px"
  field: "16px"
  card: "20px"
  sheet: "28px"
spacing:
  screen-x: "20px"
  row-x: "16px"
  card-pad: "20px"
  nav-gap: "16px"
  nav-height: "68px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "44px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-primary-active:
    backgroundColor: "{colors.accent-active}"
  button-primary-disabled:
    backgroundColor: "{colors.line}"
    textColor: "{colors.ink-soft}"
  button-ink:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    height: "44px"
    padding: "0 20px"
  button-quiet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "44px"
    padding: "0 20px"
  button-link:
    textColor: "{colors.accent-text}"
    height: "44px"
  surface:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "20px"
  sheet:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.sheet}"
  row:
    textColor: "{colors.ink}"
    height: "64px"
    padding: "12px 16px"
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    height: "48px"
    padding: "0 16px"
  pill-nav:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.graphite-soft}"
    rounded: "{rounded.control}"
    height: "68px"
  pill-nav-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  pill-nav-qr:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    size: "60px"
---

# Design System: Lonqui Socios

## Overview

**Creative North Star: "El Tablero de la Puerta"**

La app se abre parado, al sol, con una mano, en la puerta de la cancha o en la calle: el socio viene a mostrar el QR o a saber si debe. El sistema es un tablero silencioso: una escala neutra (grafito sobre blanco roto) donde el único croma es el naranja del club, y se gasta solo donde algo pide un toque: la deuda, el QR, la acción principal. Se siente software serio, no gimnasio ni billetera de tarjetas de colores.

Los estados no usan paleta: no hay verde ni rojo. "Al día" se dice con una tilde y peso, "debés" con el naranja y el monto, y cada estado lleva forma más palabra, nunca solo color. La información no depende de ninguna animación. La jerarquía la carga el peso y el tamaño de Geist, no la decoración: pocas superficies blancas con filo fino, filas dentro de una sola superficie en lugar de tarjetas sueltas, radios grandes y parejos.

Se rechaza lo que el build también rechaza: tarjetas de saldo con degradé, íconos en círculos pastel, una paleta por estado, halos de sombra. El diseño nació del contrato `.impeccable/surfaces/apps-web-src-app.md` (carta `challenger-monochrome`, seed `707e742b`), con una traducción: el acento azul de la carta pasó a ser el naranja de marca, porque "naranja y blanco" es un compromiso fijo del producto. Es un build code-led, sin comp de diseño.

**Key Characteristics:**
- Un solo croma: el naranja del club, de relleno `#F26A1B` y de texto `#C2410C`.
- Un único tema claro; no hay modo oscuro porque la app se lee al sol.
- Estados por forma y palabra; ni verde ni rojo.
- Superficie blanca con filo de 1px y sombra suave con offset, nunca halo.
- Columna de 480px máximo, pensada desde 390px; la barra píldora flota sobre el contenido.
- Movimiento corto, de una sola entrada por pantalla, con dos niveles de modo reducido.

## Colors

Neutros fríos-cálidos casi sin tinte, y un naranja que aparece poco. La rareza del naranja es lo que lo hace leerse como "tocá acá" o "ojo con esto".

### Primary
- **Naranja del Club** (`accent`, #F26A1B): relleno de la acción principal ("Pagar lo que debo"), del disco del QR en la barra, del punto de deuda, del círculo lleno de asistencia y de `::selection`. Siempre lleva texto o ícono en tinta `#111`, nunca blanco: tinta sobre este naranja mide 6.2:1; blanco daría 3.1:1 y no pasa AA. Hover `accent-hover` (#E85F10, 5.5:1) y active `accent-active` (#DB560A, 4.8:1): los tres estados quedan sobre 4.5:1. El disco del QR usa además un hover más claro, #FF7A2B, de un solo uso.
- **Naranja Quemado** (`accent-text`, #C2410C): el naranja cuando es texto (la palabra "Debe", el botón link, mensajes de error, borde de campo con error, cursor de escritura). Mide 5.2:1 sobre blanco.

### Neutral
- **Terreno** (`ground`, #FAFAFA): fondo de las pantallas.
- **Superficie** (`surface`, #FFFFFF): tarjetas, hojas, campos, botón quiet.
- **Filo** (`line`, #E7E7E4): divisores y borde de superficies; también el relleno de un botón deshabilitado.
- **Filo de Control** (`line-strong`, #8A8A85): borde de botón quiet, campos, círculos vacíos de asistencia. Mide 3.47:1 sobre blanco, lo que pide WCAG 1.4.11 para identificar un control. Es el filo de todo lo que se toca; los divisores siguen en `line`.
- **Tinta** (`ink`, #111111): texto principal, íconos, anillo de foco (18:1 sobre el terreno).
- **Tinta Suave** (`ink-soft`, #5E5E5A): texto secundario, descripciones, chevrons; al menos 4.5:1.
- **Hover** (`hover`, #F4F4F2): fondo de fila o botón al pasar o presionar.
- **Grafito** (`graphite`, #111111): la barra píldora y el botón `ink`. **Grafito Suave** (`graphite-soft`, #B4B4AF): íconos inactivos sobre grafito, 7.9:1.
- **Afuera** (`backdrop`, #EDEDEA): solo escritorio, el fondo fuera de la columna del shell.
- **Fondo de Iniciales** (`avatar-fill`, #EFEFEC): relleno único del avatar; ningún color por persona.

### Named Rules
**The One Voice Rule.** El naranja es la única voz con croma. Si una pantalla tiene más de un puñado de puntos naranjas, alguno sobra.

**The Ink-On-Orange Rule.** Sobre relleno naranja va tinta `#111`. Para texto naranja sobre blanco va `#C2410C`. Nunca texto blanco sobre `#F26A1B`, nunca texto `#F26A1B` sobre blanco.

**The No Traffic Light Rule.** No hay verde de "bien" ni rojo de "mal". Un estado nuevo se resuelve con forma, palabra y, a lo sumo, el naranja ya existente.

## Typography

**Display Font:** Geist (con ui-sans-serif, system-ui, -apple-system, Segoe UI)
**Body Font:** Geist (la misma familia)
**Label/Mono Font:** no hay; las cifras usan Geist con numerales tabulares.

**Character:** una sola sans autoalojada y neutra, con pocos tamaños. El rango lo lleva el peso (400 a 700) y el tracking negativo en los títulos, no el cambio de familia.

### Hierarchy
- **Display** (700, 40px, 1.04, -0.035em): la línea de estado de Inicio ("Estás al día" / "Debés $20.000"). Es lo primero que se lee.
- **Headline** (700, 32px, 1.1, -0.03em): `<h1>` de las pantallas hijas (`ScreenHeader`).
- **Stat** (700, 28px, 1.1, -0.03em): el número de la racha.
- **Title** (600, 20px, -0.02em): título de la hoja (`Sheet`).
- **Section** (600, 18px, -0.02em): encabezados de sección sobre las superficies ("Tu grupo familiar", "Tu racha").
- **Body** (400, 16px, 1.5): texto corrido y título de fila (600, 16px). Los párrafos usan `text-wrap: pretty` y los títulos `balance`.
- **Label** (600, 14px, sin tracking): estados (`StatusMark`, `FeeMark`), descripciones de fila en 14px/400. Botones: 15px (md) y 16px (lg) en 600.

### Named Rules
**The Tabular Money Rule.** Todo monto, DNI, fecha y contador va con numerales tabulares y de línea (`num`); los montos pasan siempre por `Money`, que además no parte línea.

**The Weight Carries Rank Rule.** No se agregan tamaños para jerarquizar: se sube el peso o se baja a `ink-soft`.

## Layout

Mobile-first desde 390px, una mano. El shell es una columna centrada de hasta 480px de ancho sobre `ground`; en escritorio (768px en adelante) queda enmarcada por filos laterales y el afuera se pinta con `backdrop`. El contenido arranca con 20px de margen lateral y 20px más el safe-area superior; las secciones se separan con 40px (`mt-10`), el título de sección va a 12px de su superficie.

Las filas son de al menos 64px, con 16px laterales y 12px verticales, y viven como lista dentro de una sola `Surface`, separadas por filo fino. Todo target táctil mide 44px o más (campos de 48px, botón lg de 52px, barra de 68px). El contenido termina con aire de sobra (`pb-nav`: alto de la barra + 16px + safe-area + 32px) para que la píldora no tape nada. Las hojas se anclan al ancho de la columna (480px), no al del viewport.

## Elevation & Depth

Híbrido y contenido: profundidad por filo de 1px más una sombra suave con offset y blur negativo, nunca un halo. El terreno es plano; la sombra aparece en lo que se separa del terreno (superficies, la píldora, las hojas) y crece con la altura del elemento.

### Shadow Vocabulary
- **Soft** (`box-shadow: 0 1px 2px rgb(17 17 17 / 0.04), 0 10px 24px -14px rgb(17 17 17 / 0.14)`): `Surface`, botones primary e ink.
- **Pill** (`box-shadow: 0 2px 6px rgb(17 17 17 / 0.18), 0 16px 32px -10px rgb(17 17 17 / 0.38)`): la barra píldora flotante. El disco del QR suma `0 2px 6px rgb(0 0 0 / 0.35)`.
- **Sheet** (`box-shadow: 0 -2px 8px rgb(17 17 17 / 0.06), 0 -20px 48px -16px rgb(17 17 17 / 0.28)`): la hoja inferior; sobre un velo de tinta al 45%.

### Named Rules
**The No Halo Rule.** Toda sombra lleva offset vertical y blur con spread negativo. Una sombra centrada y difusa alrededor del elemento no entra.

**The Surface Never Nests Rule.** Una `Surface` no va adentro de otra; dentro de una superficie las filas se separan con filo, no con más tarjetas.

## Shapes

Radios grandes y consistentes. Cápsula total (999px) para todo lo que se toca: botones, la barra, la cápsula activa, el disco del QR, avatares, el borde del indicador. 20px para superficies (`card`), 28px para hojas (`sheet`, solo esquinas superiores), 16px para campos. El filo es siempre de 1px; los controles lo llevan en `line-strong`, las superficies en `line`. Los íconos son de lucide con trazo de 1.75px (2.25px solo en la tilde de "al día" y de asistencia, que tiene que ganar peso); nunca van dentro de círculos de color.

## Components

### Buttons
- **Shape:** cápsula (999px), mínimo 44px de alto (md, 15px) o 52px (lg, 16px), peso 600; al presionar se achica a 0.98 en 150ms.
- **Primary:** naranja con tinta; hover y active oscurecen el naranja (ver Colors). Deshabilitado: relleno `line`, texto `ink-soft`, sin sombra. Un solo primary por pantalla.
- **Ink:** grafito con texto blanco, para la acción secundaria de peso.
- **Quiet:** blanco con filo `line-strong` y tinta; hover en `hover`.
- **Link:** texto `accent-text` subrayado con 4px de offset; no es cápsula.
- **Loading:** deshabilita, conserva el texto y antepone un spinner de lucide (`LoaderCircle`).
- **Focus:** anillo de 2px de tinta con 2px de aire (blanco sobre grafito).

### Cards / Containers
`Surface`: blanco, filo 1px `line`, radio 20px, sombra Soft, padding 20px (o ninguno con `SurfaceList`). Las filas (`Row`) llevan avatar o ícono a la izquierda, título 600 truncado, descripción en `ink-soft`, y a la derecha un monto o estado; si navega, chevron de 20px.

### Estados (StatusMark, FeeMark)
Vocabulario sin verde ni rojo, cada uno con forma y palabra:
- **Al día / Pagada:** tilde + la palabra, en tinta.
- **Debe:** punto naranja de 8px + "Debe" (+ monto) en `accent-text`.
- **Saldo a favor:** signo más + la palabra (+ monto), en tinta.
- **Se debita:** ícono de repetir + la palabra, en tinta.
- **Próxima:** círculo punteado + la palabra, en `ink-soft` con peso 500.
- **Asistencia (`StreakStrip`):** círculo de 32px, lleno naranja con tilde si vino, vacío con filo `line-strong` si no; el día en número tabulado debajo y el texto completo solo para lectores de pantalla.

### Inputs / Fields
`Field`: label siempre visible (15px/600) arriba, campo de 48px con radio 16px, fondo blanco y borde `line-strong`; ayuda permanente debajo en `ink-soft`. Foco: el anillo global de tinta. Error: borde `accent-text`, ícono de alerta y mensaje en `accent-text` que nombra el problema y la salida, enlazado con `aria-describedby`. Solo lectura: fondo `ground`.

### Navigation

#### La barra píldora (componente firma)
Cápsula flotante grafito (`#111`) de 68px de alto y hasta 360px de ancho, centrada sobre la columna a 16px del borde (más el safe-area), con sombra Pill. Tres lugares: Inicio, QR, Perfil. Los destinos inactivos son solo ícono de 24px en `graphite-soft`; el activo se expande a una cápsula blanca con ícono y etiqueta (15px/600, tinta), y esa cápsula se desliza entre destinos con un resorte amortiguado sin rebote (`layoutId` compartido; rigidez 520, amortiguación 40). Inicio también está activo en Cuotas y Asistencia; Perfil, en sus hijas. El centro no navega: es un disco naranja de 60px con el ícono de QR en tinta, siempre presente, que abre la hoja desde cualquier pantalla (`aria-haspopup="dialog"`).

#### La hoja del QR (componente firma)
Una `Sheet` en variante `grow`: nace del disco del QR con escala (0.14 a 1, 440ms ease-out exponencial) y cierra en 260ms; con movimiento reducido solo hace fade. Panel blanco con radio superior de 28px, máximo 92dvh y 480px de ancho, velo de tinta al 45%, scroll del fondo bloqueado, foco atrapado, Escape cierra y el foco vuelve al botón que la abrió. Adentro: el QR grande y centrado (hasta 340px, 86vw), nombre y número de socio, una barra de vida del token (filo `line` con relleno de tinta) con los segundos restantes en cifras tabulares, y un estado de renovación (`role="status"`). El token vive 60 s y se renueva cada 30 s mientras la hoja está abierta; vencido, el QR baja a 25% de opacidad y avisa por texto.

### Pantallas y estados
Una cabecera (`ScreenHeader`) con título de 32px y, si es hija, botón "Volver" de 44px. Escudo del club a la derecha del saludo en Inicio. Estados de error y esqueletos en `views/estados`.

### Movimiento
- **Una entrada por pantalla.** `Reveal` (CSS puro): fade más corrimiento de 8px (10px en el segundo bloque), 500ms, ease-out exponencial. A lo sumo dos escalones por pantalla (retraso de 90ms), nunca una cascada.
- **Una sola curva de entrada:** ease-out exponencial `cubic-bezier(0.16, 1, 0.3, 1)`. Duraciones: fast 160ms, base 280ms, hoja al abrir 440ms, al cerrar 260ms, reveal 500ms. El resorte es solo el de la cápsula de la barra.
- **Modo reducido en dos niveles con el mismo resultado:** `prefers-reduced-motion` del sistema y la opción propia "Reducir animaciones" en Perfil (`data-motion="reduced"` en `<html>`, cookie `lq_motion` de un año que el server lee para evitar el parpadeo). En ambos se acortan animaciones y transiciones a 0.01ms, el reveal se anula y los cambios son instantáneos; el estado final es idéntico.
- **Excepción:** el spinner del botón en carga (`lq-spin`) sigue girando en modo reducido, porque sin giro "cargando" no se distingue de "trabado".

## Do's and Don'ts

### Do:
- **Do** usar tinta `#111` sobre el relleno naranja y `#C2410C` para texto naranja; son los pares medidos del sistema.
- **Do** decir cada estado con forma y palabra (tilde, punto, signo más, ícono) además de color.
- **Do** poner el filo `line-strong` (#8A8A85) a todo control que se toca, y `line` a divisores y superficies.
- **Do** juntar filas en una sola `SurfaceList` con filo fino; una superficie por tema, no una tarjeta por ítem.
- **Do** pasar montos por `Money` y usar `num` en cifras; los montos son centavos enteros.
- **Do** dejar el último contenido con `pb-nav` para que la barra no tape nada.
- **Do** usar ease-out exponencial para toda entrada, una por pantalla, y verificar que la pantalla funcione con el modo reducido encendido.
- **Do** mantener target táctil de 44px o más y íconos de lucide con trazo de 1.75px.

### Don't:
- **Don't** usar verde, rojo ni una paleta por estado; el croma es del club.
- **Don't** poner texto blanco sobre `#F26A1B` ni texto `#F26A1B` sobre blanco.
- **Don't** hacer tarjetas de saldo con degradé, ni íconos dentro de círculos pastel, ni color por persona en el avatar.
- **Don't** usar sombras de halo (centradas y difusas); toda sombra lleva offset y spread negativo.
- **Don't** anidar una `Surface` dentro de otra.
- **Don't** hacer depender información de una animación, ni animar con rebote, elásticos o curvas distintas del ease-out exponencial (la cápsula de la barra es la única con resorte).
- **Don't** agregar un modo oscuro: la app se lee al sol.
- **Don't** dejar que el spinner de carga se detenga con movimiento reducido.

## Pendientes (no resueltos en el build)

- **Escudo:** `public/escudo.png` es un placeholder; al llegar el definitivo solo se cambia el archivo.
- **Acciones de pago y suscripción:** son de muestra. Crear la preferencia de Mercado Pago, el preapproval y su cancelación están marcados `TODO(S-pagos)`; el texto de `PayDebt` vuelve a hablar de Mercado Pago cuando exista el `init_point`.
- **Sesión y perfil:** cerrar sesión, actualizar contacto y cambiar contraseña son de muestra (`TODO(S3)`).
- **Datos sintéticos:** todo sale de `packages/core/src/data/sample.ts` hasta que se reemplace por las RPC `portal_*`.
