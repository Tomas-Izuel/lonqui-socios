# Lonqui Socios — app del socio

Leé primero `../CLAUDE.md` (el workspace) y las reglas del dominio en
`../backoffice-lonqui/CLAUDE.md`: esta app escribe sobre la misma base.

> **Estado (2026-11-30):** diseño «Cristal tibio» y pantallas navegables con **datos de muestra**,
> más el **ingreso real por token** (S3): `/entrar`, `/pedir-acceso`, sesión por cookies del servidor y
> guard. Con sesión real, Inicio muestra solo el nombre y los socios vinculados (`portal_me`); cuotas,
> asistencia, QR, datos y suscripciones siguen siendo de muestra y **solo se ven con `next dev` o en el
> modo demo (ver «Modo demo»), nunca en un build de producción real**. Para ver el Inicio real con una
> cuenta de verdad: `npm run build && npm run start -w @lonqui/web`. Faltan S4 en adelante
> (`../docs/pipelines/2026-11-24-app-socios/01-tasks.md`).

## Qué es

Web app para que **los socios** del club la usen **desde el celular**. Por ahora web;
**más pronto que tarde se migra a Expo (React Native)**, así que la lógica no puede depender
del framework web.

## Estructura (npm workspaces)

```
apps/web/            Next 16 (App Router), Tailwind v4, motion, lucide-react
  src/app/           ruteo fino: adaptadores que llaman a @lonqui/core y pasan props
  src/views/         presentación pura (sin datos, sin @supabase/*)
  src/lib/           utilidades de UI (cn, motion) y modo demo (demo.ts)
packages/core/       portable (@lonqui/core): sin next, sin react-dom, sin APIs de browser
  src/domain/        tipos del dominio
  src/data/port.ts   PortalData: el puerto de datos que las pantallas consumen
  src/data/sample.ts DATOS SINTÉTICOS (se reemplazan por las RPC portal_*)
  src/lib/           dinero (centavos), fechas en zona argentina
```

Los datos entran por `PortalData`. Cambiar de muestra a Supabase es reemplazar la
implementación del puerto; las pantallas no cambian.

## Diseño (vinculante)

El diseño lo gobierna `impeccable`: `PRODUCT.md`, el *Direction contract* en
`.impeccable/surfaces/apps-web-src-app.md` (manda ese archivo) y `DESIGN.md`. Resumen del mundo
vigente, **«Cristal tibio»**: campo de degradé durazno tenue a blanco con dos manchas de luz naranja
desenfocadas, y todo lo que se lee sobre **láminas de cristal esmerilado** (`Cristal`, blanco
translúcido con blur, filo blanco de 1px, radios grandes); **solo Geist** (sin cara display);
texto en tinta cálida, nunca gris frío; el naranja pleno solo en cosas chicas (disco del QR,
anillos) y la acción principal es un **botón pastilla naranja profundo con texto blanco**;
**chips de estado** translúcidos con ícono y texto (`EstadoChip`), nunca verde ni rojo; sin
franjas, puntos ni doble borde; píldora flotante de cristal con el QR al centro; íconos de lucide
(los del backoffice); animaciones con `motion` y **movimiento reducido** en dos niveles
(`prefers-reduced-motion` y la opción propia, cookie `lq_motion`), más `prefers-reduced-transparency`
(el cristal cae a blanco sin blur). Ninguna información depende de una animación. Todo texto se
mide contra el punto más oscuro detrás de él.

## Qué puede hacer el socio

1. **Registrarse e iniciar sesión.** La sesión no vence; solo "Cerrar sesión" la cierra.
2. Al registrarse la cuenta **se vincula con su socio del backoffice** (DNI, teléfono, email,
   nombre; lo dudoso va a Revisión en el backoffice).
3. **Grupo familiar**: el responsable ve y gestiona al resto.
4. **Estado de cuenta** propio y del grupo, desagregado: al día, debe, saldo a favor.
5. **Pagar deudas puntuales** con Mercado Pago o **suscribirse** al débito mensual **con Mobbex**
   (todavía sin cuenta); la suscripción no cancela la deuda previa.
6. **QR de ingreso** (vida corta, se renueva solo) y **asistencia** con racha.

## Reglas

- Mobile-first, una mano, 390px. Es la superficie del socio, no la de la Comisión.
- Dinero en centavos enteros; fechas en `America/Argentina/Buenos_Aires`.
- Datos de menores: nunca loguear nombres, DNI, teléfono ni email; loguear ids.
- UI en español rioplatense; código en inglés. Todo `<form>` lleva `method="post"`.
- Dependencias: se instalan desde el hilo principal, ningún agente corre `npm install`.
- Todo lo de `../CLAUDE.md` ("Una sola base, dos apps") aplica sin excepciones.

## Modo demo

`DEMO_MODE=1` (variable de servidor, **solo en el proyecto de Vercel de la demo**) hace que la app corra sin
Supabase, sin Turnstile y sin pagos: sin sesión, con los datos de `sampleData`, `/entrar` y `/pedir-acceso` vuelven
a `/` y `/api/v1/access/*` da 404. Falla cerrado (error 500 en el proxy, el guard y las acciones) si en el
entorno existe `SUPABASE_SECRET_KEY` o `NEXT_PUBLIC_SUPABASE_URL`: el proyecto de la demo no lleva ninguna
variable de Supabase. Helper: `isDemoMode()` en `apps/web/src/lib/demo.ts`.

## Tests

**No escribir tests.** Ni el hilo principal ni los agentes (Tomás, 2026-11-24): no se crean
archivos de test ni se invoca `test-engineer` salvo que Tomás lo pida explícitamente.
La puerta antes de commitear: reviewer `APPROVED` + `npm run typecheck` + `npm run lint`.
