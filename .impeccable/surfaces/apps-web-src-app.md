---
version: 1
slug: "apps-web-src-app"
primary_target: "apps/web/src/app"
related_targets: []
---

# App de socios — shell y pantallas del socio (Operate)

Superficie: la app completa del socio, 390px primero, migrable a Expo. Modo Operate: el socio viene a mostrar el QR o a saber si debe.

## Direction contract

**THESIS.** Producto monocromo con rigor: una escala neutra (grafito sobre blanco roto) donde el **único croma es el naranja del club**, y se gasta solo en lo que pide un toque (la deuda, el QR, la acción principal). La app se siente de un software serio y silencioso, no de un gimnasio ni de una billetera con tarjetas de colores. Rechaza: tarjetas de saldo con degradé, íconos en círculos pastel, una paleta por estado. Elegido por Tomás (2026-11-24) entre las alternativas; traducción de la carta: el acento azul `#2F6FED` se reemplaza por el naranja de marca porque "naranja y blanco" es un compromiso fijo en PRODUCT.md.

**OWN-WORLD.** Terreno `#FAFAFA`, superficies `#FFFFFF` con filo de 1px `#E7E7E4` y sombra suave con offset (sin halo). Tinta `#111111`, secundaria `#5E5E5A` (≥4.5:1). Acento: naranja `#F26A1B` como relleno (botón del QR, marca de deuda, dot de racha) y quemado `#C2410C` cuando es texto. Sin verde ni rojo: "al día" se dice con una tilde y peso, "debés" con el naranja y el monto. Tipografía Geist sans autoalojada, pocos tamaños, el rango lo lleva el peso; numerales tabulares. Radios grandes y consistentes (20/28px). Barra inferior: píldora flotante grafito `#111111`, íconos lucide de 1.75px, el ítem activo se expande a una cápsula blanca con su etiqueta, el QR central es un disco naranja sin texto. Íconos de lucide como en el backoffice (Home, QrCode, UserRound, etc.).

**STORY.** El socio entiende en un vistazo si está al día; si debe, ve cuánto y de quién del grupo y paga en dos toques; si va a la cancha, toca el QR central desde cualquier pantalla y le sale grande, brillante y centrado. Cree que la app es del club porque el escudo y el naranja aparecen exactamente donde importa. Hace: pagar, mostrar el QR, mirar sus días.

**FIRST VIEWPORT.** Inicio en 390×844. Arriba, saludo corto con el nombre y el escudo chico a la derecha. Una línea de estado a escala grande en grafito ("Estás al día" o "Debés $20.000") que es lo primero que se lee, con el botón "Pagar lo que debo" debajo en naranja cuando hay deuda. Debajo, el grupo familiar como filas (avatar de iniciales, nombre, estado, monto) sobre una sola superficie blanca, no tarjetas separadas. Después, la racha: número grande tabulado y una tira de las últimas fechas de clase. Al pie, la píldora flotante a 16px del borde, centrada, con el QR naranja al medio; el contenido termina con aire para que la píldora no tape nada.

**FORM.** Producto monocromo (carta elegida `challenger-monochrome`, seed `707e742b`), con traducción de acento. Firma de movimiento: la cápsula del ítem activo se desliza entre destinos (layout animation, resorte amortiguado) y el QR se abre como hoja desde el botón central (escala y radio desde su origen). Gramática de movimiento: entradas de una sola vez en ease-out exponencial, nada que dependa de la animación. Modo reducido en dos niveles: `prefers-reduced-motion` del sistema y un interruptor propio en Perfil, que apaga resortes, desplazamientos y cascadas y deja cambios instantáneos.

**FINISH.** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
