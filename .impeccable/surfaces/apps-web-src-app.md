---
version: 1
slug: "apps-web-src-app"
primary_target: "apps/web/src/app"
related_targets: []
---

# App de socios — shell y pantallas del socio (Operate)

Superficie: la app completa del socio, 390px primero, migrable a Expo. Modo Operate: el socio viene a mostrar el QR o a saber si debe. Rediseño (2026-11-29): reemplaza el mundo «producto monocromo». Se mantienen la navegación (Inicio · QR · Perfil en píldora flotante), los íconos lucide, la lógica, las pantallas y el movimiento reducido en dos niveles. Además se muestra públicamente como demo.

## Direction contract

**REVISIÓN 2 (Tomás, 2026-11-29, tras ver «Capas»):** «el estilo sigue mal», tampoco le gusta la fuente de los títulos. Dejó una imagen de inspiración SOLO de estilo (`.impeccable/references/inspiration-glass.png`: app deportiva con fondo de degradé tenue, tarjetas de cristal esmerilado, radios grandes, chips en pastilla, botones circulares, tira de días con círculos, barra flotante translúcida). Hay que llevarla a los colores y al contenido del club (naranja, no verde). Esta revisión está fijada por el usuario y pisa lo anterior (chapa de esmalte, orla, capas sin cristal, Bowlby One).

**THESIS.** Cristal tibio: la app vive sobre un campo de degradé cálido (durazno tenue a blanco, con dos manchas de luz naranja desenfocadas) y todo lo que se lee descansa sobre láminas de cristal esmerilado: blanco translúcido con `backdrop-filter: blur`, filo blanco de 1px, radios grandes, sombra suave. Rechaza el naranja pleno en campos y cualquier ornamento duro (franjas, puntos, remaches, doble filo). Un solo estilo de tipografía limpia. Elegido por Tomás con imagen de referencia (2026-11-29).

**OWN-WORLD.** Campo: degradé vertical de `#FFFFFF` a duraznos tenues (`#FFF4EA`, `#FFE9D6`) con dos manchas radiales naranjas muy suaves desenfocadas (opacidad ≤ 0.25) detrás del contenido. Cristal: `rgba(255,255,255,.6–.75)` con blur 16–24px, filo `rgba(255,255,255,.9)` de 1px, radios 24–32px, sombra suave con offset y blur. Tinta cálida `#1F1410` para todo texto; secundaria `#5E4A40`; texto naranja `#AD3906`. Naranja del club `#F26A1B` solo para relleno chico (disco del QR, marcas de la racha, anillos). La acción principal es un botón pastilla naranja profundo (degradé sutil entre dos naranjas oscuros que midan ≥4.5:1 con texto BLANCO en todo el botón, p. ej. cerca de `#C2410C`), igual que el botón verde oscuro de la referencia. Tipografía: solo Geist (sin cara display), títulos en 600–700 con tracking apretado, cifras tabulares, jerarquía por tamaño y peso. Chips: pastillas translúcidas con ícono lucide y texto en tinta (al día, debe, vencida, saldo a favor, anulada tachada), distinguibles por ícono y texto, nunca verde/rojo. Botones de ícono circulares de cristal de 44px (volver, más). Tira de días con círculos (como la referencia). Barra de navegación: píldora flotante de cristal con íconos en círculos, el activo en círculo blanco con su etiqueta, QR central en disco naranja sin texto. Todo texto se mide contra el punto más oscuro detrás de él (el cristal deja pasar el fondo).

**STORY.** El socio ve en un vistazo si está al día; si debe, cuánto y de quién, y paga en dos toques; si va a la cancha toca el QR y le sale grande y centrado. Se siente moderna, liviana y del club por el durazno y el naranja. La racha se lee como una tira de la semana con círculos: asististe, hoy, próxima clase.

**FIRST VIEWPORT.** Inicio en 390×844. Arriba: escudo en un círculo de cristal + «Hola, Laura». Una lámina de cristal grande con el escudo muy tenue de marca de agua detrás: el estado en grande («Estás al día» / «Debés $ 40.000»), una línea de contexto, y el botón pastilla naranja profundo («Pagar lo que debo»). Debajo, la racha: lámina de cristal con «5 clases seguidas» y la tira de la semana en círculos (asistidos con tilde, hoy con anillo naranja, próxima clase marcada) y una barra fina hacia la mejor racha. Luego el grupo familiar en filas de cristal con chips. Píldora flotante de cristal a 16px del borde.

**FORM.** «Cristal tibio» (seed eab68106 del sorteo original; revisiones 1 y 2 fijadas por el usuario; code-led). Firma: el campo de luz con las láminas de cristal que entran con un fundido y leve desplazamiento escalonado una sola vez, y la tira de la racha que se enciende de izquierda a derecha. Movimiento: ease-out exponencial; la cápsula de la píldora se desliza entre destinos; el modo reducido en dos niveles apaga escalonado y desplazamientos y la tira queda encendida. Nada depende de la animación. Rendimiento: el blur es un efecto específico; en el modo reducido «celulares viejos» (opción propia `lq_motion`) el cristal cae a blanco translúcido sin blur.

**FINISH.** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
