import 'server-only'
import { isDemoMode } from '@/lib/demo'
import { jsonNoStore } from './http'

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
export function guardJsonPost(request: Request): Response | null {
  // Demo: no hay ingreso ni base. Las dos rutas de /api/v1/access no existen.
  if (isDemoMode()) return jsonNoStore({ error: 'not_found' }, 404)
  const site = request.headers.get('sec-fetch-site')
  if (site && site !== 'same-origin' && site !== 'none') {
    return jsonNoStore({ error: 'forbidden' }, 403)
  }
  const mediaType = request.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase()
  if (mediaType !== 'application/json') {
    return jsonNoStore({ error: 'unsupported_media_type' }, 415)
  }
  return null
}
