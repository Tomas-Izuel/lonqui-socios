import 'server-only'

/**
 * Guardas comunes de los POST de /api/v1/access. Cuerpos de error genéricos: no dicen qué se esperaba más
 * allá del código.
 *
 * - `Content-Type: application/json` obligatorio. Un `<form>` cruzado o un `fetch` `no-cors` solo pueden mandar
 *   tipos "simples" (texto plano, urlencoded, multipart); con JSON el navegador exige preflight, y sin cabeceras CORS
 *   el pedido cruzado muere ahí. Corta el login CSRF por formulario cruzado (el canje abriría una sesión ajena).
 * - `Sec-Fetch-Site`: si el navegador lo manda, tiene que ser el mismo origen (`same-origin`) o una acción del
 *   usuario sin origen (`none`). Los clientes sin navegador (Expo, curl) no lo mandan y pasan.
 */
const NO_STORE = { 'Cache-Control': 'no-store' } as const

export function guardJsonPost(request: Request): Response | null {
  const site = request.headers.get('sec-fetch-site')
  if (site && site !== 'same-origin' && site !== 'none') {
    return Response.json({ error: 'forbidden' }, { status: 403, headers: NO_STORE })
  }
  const mediaType = request.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase()
  if (mediaType !== 'application/json') {
    return Response.json({ error: 'unsupported_media_type' }, { status: 415, headers: NO_STORE })
  }
  return null
}
