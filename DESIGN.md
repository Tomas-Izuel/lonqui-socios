---
name: Lonqui Socios
description: La app del socio del Club Naranja y Blanco como cristal tibio, láminas de vidrio esmerilado sobre un campo de luz durazno, con un solo botón naranja profundo.
colors:
  ground: "#FFFFFF"
  peach-50: "#FFF4EA"
  peach-100: "#FFE9D6"
  peach-200: "#FFD9BC"
  line: "#EBD7C6"
  line-strong: "#8F7B6E"
  ink: "#1F1410"
  ink-soft: "#5E4A40"
  ink-hover: "#33241D"
  accent: "#F26A1B"
  accent-deep: "#C2410C"
  accent-text: "#AD3906"
  accent-dark: "#8F2D04"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  figure-hero:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "tabular-nums lining-nums"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  heading:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1
  caption:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.25
  micro:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1
rounded:
  card: "20px"
  glass-small: "24px"
  glass: "28px"
  sheet: "32px"
  capsule: "999px"
spacing:
  gutter: "20px"
  glass-padding: "20px"
  glass-padding-hero: "24px"
  nav-height: "68px"
  nav-gap: "16px"
  tap-min: "44px"
  column-max: "480px"
components:
  glass:
    backgroundColor: "rgba(255,255,255,0.68)"
    textColor: "{colors.ink}"
    rounded: "{rounded.glass-small}"
    padding: "20px"
  button-primary:
    backgroundColor: "{colors.accent-deep}"
    textColor: "#FFFFFF"
    typography: "{typography.label}"
    rounded: "{rounded.capsule}"
    height: "44px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.accent-text}"
  button-primary-active:
    backgroundColor: "{colors.accent-dark}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "#FFFFFF"
    typography: "{typography.label}"
    rounded: "{rounded.capsule}"
    height: "44px"
    padding: "0 20px"
  button-ink-hover:
    backgroundColor: "{colors.ink-hover}"
  button-quiet:
    backgroundColor: "rgba(255,255,255,0.68)"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.capsule}"
    height: "44px"
    padding: "0 20px"
  button-link:
    textColor: "{colors.accent-text}"
    height: "44px"
  estado-chip:
    backgroundColor: "rgba(242,106,27,0.30)"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.capsule}"
    height: "32px"
    padding: "4px 12px"
  day-chip:
    backgroundColor: "rgba(242,106,27,0.30)"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.capsule}"
    size: "40px"
  pill-nav:
    backgroundColor: "rgba(255,255,255,0.9)"
    rounded: "{rounded.capsule}"
    height: "68px"
  qr-disc:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.capsule}"
    size: "60px"
  input:
    backgroundColor: "rgba(255,255,255,0.8)"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.card}"
    padding: "0 16px"
  inline-alert:
    backgroundColor: "rgba(242,106,27,0.20)"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.card}"
    padding: "12px 16px"
---

# Design System: Lonqui Socios

## Overview

**Creative North Star: "Cristal tibio"**

La app vive sobre un campo de luz: un degradé fijo de blanco a duraznos con dos manchas naranjas tenues (arriba a la derecha, abajo a la izquierda). Todo lo que se lee descansa sobre láminas de cristal esmerilado, blanco translúcido con desenfoque y filo blanco de 1px, de radios grandes. El naranja del club casi no se pinta: aparece en el disco del QR, en anillos, en tildes chicas y, como acción, en un único botón pastilla naranja profundo con texto blanco. La mirada es cálida, ligera y de una mano, pensada para leerse al sol en un celular de 390px.

Es una superficie de operación (mostrar el QR, saber si se debe), no una vitrina. La densidad es baja: una lámina por idea, sin láminas dentro de láminas, un solo tipo de letra (Geist) y tinta cálida para todo el texto. El estado de cuenta se dice con ícono, texto y tono durazno; nunca con verde ni rojo, porque el único croma de la app es el naranja.

Rechazos confirmados: nada de franjas, puntos ni doble borde, nada de grises fríos, nada de cara display ajena a Geist (el mundo anterior de chapa de esmalte, Bowlby One y orla está abandonado).

**Key Characteristics:**
- Un solo tema claro; no hay modo oscuro.
- Cristal como único contenedor de contenido; el texto se mide contra el peor punto del campo detrás.
- Naranja pleno solo en cosas chicas; el texto naranja usa el tono quemado.
- Sombras suaves y tintadas de naranja oscuro, siempre con offset y blur.
- Movimiento reducido en dos niveles y transparencia reducida: el estado final es idéntico.

## Colors

Paleta cálida de un solo croma: blanco y duraznos para el campo, tinta marrón cálida para el texto, y una familia de naranjas que se reparte por trabajo (relleno chico, texto, botón).

### Primary
- **Naranja del Club** (`accent`): relleno chico solamente, el disco del QR, anillos de "hoy", tintes translúcidos de chips y alertas (al 20, 30 y 45%) y las manchas del campo. Con tinta encima mide 5.88:1; nunca con texto blanco.
- **Naranja Profundo** (`accent-deep`): arriba del degradé del botón principal, con texto blanco (5.18:1).
- **Naranja Quemado** (`accent-text`): el naranja para TEXTO (6.24:1 sobre blanco, 5.44:1 sobre el cristal en su peor punto): enlaces, mensajes de error, ícono de alerta, tilde de asistencia, abajo del degradé del botón y su hover.
- **Naranja Brasa** (`accent-dark`): hover del fin del degradé y estado activo del botón principal (8.25:1 con blanco).

### Neutral
- **Blanco** (`ground`): inicio del campo y base del cristal.
- **Durazno Tenue / Durazno / Durazno Cálido** (`peach-50`, `peach-100`, `peach-200`): campo de luz (fondo de `html`, cierre del degradé), cristal teñido, avatar, esqueleto, hover y el círculo del reloj de "próxima clase".
- **Tinta Cálida** (`ink`): todo el texto; 15.7:1 sobre el cristal en su peor punto. También el foco y el botón `ink`.
- **Tinta Suave** (`ink-soft`): texto secundario, placeholders y íconos inactivos (8.3:1 sobre blanco, 7.2:1 sobre el cristal). Nunca sobre naranja pleno.
- **Tinta Hover** (`ink-hover`): hover del botón `ink`.
- **Filo Suave** (`line`): divisores y bordes decorativos.
- **Filo de Control** (`line-strong`): borde de input, casilla e interruptor (4.02:1 sobre blanco, 3.50:1 sobre el cristal; pide 3:1).

### Named Rules
**The Small Orange Rule.** El naranja pleno (`accent`) es relleno chico: disco, anillo, tinte. Una superficie grande en naranja pleno rompe el mundo.

**The Burnt Text Rule.** Todo texto naranja usa `accent-text`; `accent` con texto encima solo lleva tinta, nunca blanco ni naranja.

**The Worst-Point Rule.** Todo texto se mide contra el punto más oscuro detrás de él, no contra el blanco: el cristal deja pasar el campo (peor punto: mancha sobre durazno, #FCC9A7).

## Typography

**Display Font:** Geist (con ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif)
**Body Font:** Geist
**Label/Mono Font:** Geist; las cifras usan numerales tabulares y lining (`num`)

**Character:** Una sola familia sans con pesos 600 y 700 y tracking apretado en los tamaños grandes; la jerarquía sale del tamaño y el peso, no de otra cara.

### Hierarchy
- **Display** (700, 2.5rem/40px, 1.04, -0.035em): el estado de la cuenta en Inicio.
- **Figure hero** (700, 2.75rem/44px, 1, -0.04em, tabulares): la racha y el monto grande (utilidad `figure-hero`).
- **Title** (700, 1.75rem/28px, 1.1, -0.03em): título de pantalla (`h1`) y de hoja.
- **Heading** (600, 1.125rem/18px, 1.3, -0.02em): título de sección (`h2`); también el título de segundo orden en tinta suave.
- **Body** (400, 16px, 1.5): texto corrido y valor de campos; ayudas y secundarios a 14px (`text-sm`, tinta suave).
- **Label** (600, 15px): botones, etiquetas de campo (700), texto de la píldora, alertas.
- **Caption** (600, 14px): texto de `EstadoChip`.
- **Micro** (13px, 500/700): día de la semana en la tira de días y el banner de demo. Es el piso: no hay nada por debajo.
- Montos puntuales de fila a 20px (`text-xl`, 700); nombre en el QR a 18px (`text-lg`, 700).

### Named Rules
**The One Family Rule.** Solo Geist. Una cara display o de rótulo distinta es un defecto, no un acento.

**The Tabular Figures Rule.** Montos, DNI, fechas y números de día van con `num` (tabulares, lining).

## Layout

Columna única de máximo 480px centrada, mobile-first y pensada a 390px; también se prueba a 320px (el texto baja de línea sin desbordar y los montos no se parten). Gutter lateral de 20px, ritmo vertical de 20px entre láminas (`gap-5`) y 12px dentro de cabeceras. La pantalla termina con aire para la píldora flotante (`pb-nav`: altura de la barra 68px + 16px de distancia + safe-area + 32px). Las cabeceras suman el safe-area superior más 20px. Todo objetivo táctil mide al menos 44px (botón `lg` 56px, círculos de la barra 52px, disco del QR 60px). La tira de días reparte 7 círculos de 40px a lo ancho.

## Elevation & Depth

Híbrido: la profundidad sale del desenfoque del campo detrás de cada lámina (blur 20px y saturación 1.4) más sombras suaves tintadas de naranja oscuro, siempre con offset y blur y un filo interno blanco arriba. Con «Reducir animaciones» o `prefers-reduced-transparency` el cristal cae a blanco más opaco (84%, fuerte 96%, durazno 88%) y sin desenfoque.

### Shadow Vocabulary
- **Soft** (`0 1px 2px rgb(31 20 16 / .05), 0 8px 20px -12px rgb(122 54 12 / .22)`): botón `ink`, cápsula activa de la barra.
- **Glass** (`inset 0 1px 0 rgb(255 255 255 / .9), 0 2px 6px rgb(122 54 12 / .05), 0 18px 36px -16px rgb(122 54 12 / .28)`): toda lámina de cristal.
- **Pill** (`inset 0 1px 0 rgb(255 255 255 / .9), 0 4px 10px rgb(122 54 12 / .1), 0 20px 40px -14px rgb(122 54 12 / .38)`): la barra píldora flotante.
- **Sheet** (`inset 0 1px 0 rgb(255 255 255 / .9), 0 -2px 8px rgb(122 54 12 / .06), 0 -22px 48px -16px rgb(122 54 12 / .34)`): hojas inferiores, proyectada hacia arriba.
- **Button** (`inset 0 1px 0 rgb(255 255 255 / .28), 0 1px 2px rgb(31 20 16 / .14), 0 10px 18px -8px rgb(173 57 6 / .55)`): botón principal y disco del QR.

### Cristal: recetas
- **glass** (por defecto): blanco 68%, filo blanco 90% de 1px, blur(20px) saturate(1.4).
- **strong**: blanco 90%; para hojas, la barra y el banner, que se apoyan sobre algo oscuro o movido (el telón `ink` al 40%).
- **peach**: durazno `#FFE9D6` al 72%; cristal teñido.

### Named Rules
**The No Nested Glass Rule.** Una lámina no contiene otra lámina; dentro van filas con divisores finos o chips.

**The Soft Shadow Rule.** Las sombras son suaves, con offset y blur, tintadas de naranja oscuro. Nunca duras ni de offset sin blur.

## Shapes

Esquinas generosas y concéntricas: 20px para controles, filas y alertas; láminas de 24px (chica), 28px (lista, con `overflow` oculto) y 32px (héroe y hojas, solo las esquinas de arriba en hojas). Botones, chips, círculos y la barra son cápsulas completas. Filos de 1px blanco en cristal y en chips (blanco 70%). Escudo del club como marca de agua opcional dentro de una lámina: monocromo durazno al 11%, abajo a la derecha, decorativo.

## Components

### Cristal
La lámina base (`Cristal`): variantes `hero`, `list` y `small`; tonos `glass`, `strong` y `peach`; relleno 24, 0 o 20px según la variante. Entra con fundido y desplazamiento de 12px en 0.6s, escalonada, una sola vez.

### Buttons
- **Shape:** cápsula completa; alto mínimo 44px (`md`, 15px, 0 20px) o 56px (`lg`, 16px, 0 28px); peso 600; en carga conserva el texto y suma un spinner.
- **Primary:** degradé vertical `accent-deep` a `accent-text`, texto blanco, sombra de botón. Es la única acción principal de la pantalla.
- **Hover / Active:** hover `accent-text` a `accent-dark`; active `accent-dark` plano y escala 0.98.
- **Ink:** tinta con texto blanco (18:1); hover `ink-hover`.
- **Quiet:** cristal con tinta; hover blanco 80%.
- **Link:** `accent-text` subrayado de 1px con separación 4px.
- **Disabled:** blanco 60% con tinta suave, sin sombra (7.2:1).

### Chips
- **EstadoChip:** cápsula de 32px de alto con ícono lucide de 16px, texto en tinta de 14px y filo blanco 70%. Tonos: Al día `accent/20` con tilde, Debe `accent/30` con reloj, Vencida `accent/45` con alerta, Saldo a favor blanco 70% con +, Anulada blanco 50% con texto tachado, Neutral blanco 60%. Se distingue por ícono, texto y tono, nunca por verde ni rojo.
- **DayChip:** día de la semana en 13px y círculo de 40px con el número. Asistido: `accent/30` con tilde en un disco `accent-text` de 14px; próxima clase: blanco con reloj en `peach-200`; hoy: anillo `accent` de 2px y "Hoy" en negrita; sin clase: blanco 60%. Los asistidos se encienden de izquierda a derecha.

### Inputs / Fields
- **Style:** blanco 80%, filo `line-strong` de 1px, radio 20px, texto de 16px; label de 15px en 700 arriba; ayuda de 14px en tinta suave.
- **Focus:** anillo de tinta de 2px con 2px de aire (global).
- **Error:** filo y anillo `accent-text` más ícono y mensaje en 600: doble señal, no solo color.

### Navigation
Barra píldora flotante de cristal fuerte: 68px de alto, hasta 360px de ancho, anclada a la columna, con Inicio, QR y Perfil. Íconos lucide de 24px en círculos de 52px; el activo es una cápsula blanca con su etiqueta (15px, 600) que se desliza entre destinos con un resorte. El QR central es un disco `accent` de 60px con ícono de tinta que abre la hoja de ingreso desde cualquier pantalla.

### Hojas
Cristal fuerte con esquinas superiores de 32px, tope de 92dvh, telón `ink` al 40%; entran en 0.44s y salen en 0.26s.

### Avisos
`InlineAlert`: tinte `accent/20` con filo blanco, ícono `accent-text`, texto de 15px en 600 con tinta; el error se anuncia como `alert` y la información como `status`. El banner de demo es una franja pegada arriba de cristal fuerte con texto de 13px.

## Do's and Don'ts

### Do:
- **Do** poner todo contenido sobre `Cristal` y todo texto en `ink` (o `ink-soft` para secundarios).
- **Do** reservar el naranja pleno (`#F26A1B`) para disco, anillos y tintes; usar `#AD3906` para texto naranja.
- **Do** dar un solo botón principal por pantalla: cápsula naranja profunda con texto blanco.
- **Do** decir cada estado con ícono lucide y texto, además del tono (`EstadoChip`, `DayChip`).
- **Do** usar solo Geist; jerarquía por tamaño y peso, cifras con `num`.
- **Do** respetar los dos niveles de movimiento reducido y `prefers-reduced-transparency`; ninguna información depende de una animación.
- **Do** curvas `cubic-bezier(0.16, 1, 0.3, 1)` como única curva de entrada.

### Don't:
- **Don't** usar verde ni rojo para estados; el único croma es el naranja.
- **Don't** poner texto blanco sobre `accent` pleno, ni `ink-soft` sobre naranja pleno.
- **Don't** anidar láminas de cristal ni apilar doble borde.
- **Don't** usar franjas, puntos, orlas ni sellos rotados (el mundo de chapa abandonado).
- **Don't** usar otra cara tipográfica ni grises fríos.
- **Don't** usar sombras duras sin blur ni modo oscuro.
- **Don't** bajar de 13px ni dejar un objetivo táctil de menos de 44px.
