import 'server-only'
import type { z } from 'zod'

/**
 * Piezas comunes de los route handlers de /api/v1/access. Toda respuesta lleva `no-store`: nunca se cachea
 * nada del ingreso (ni en el CDN ni en el navegador).
 */
const NO_STORE = { 'Cache-Control': 'no-store' } as const

export function jsonNoStore(body: unknown, status = 200): Response {
  return Response.json(body, { status, headers: NO_STORE })
}

/** 400 con cuerpo genérico `{ error }`. */
export const badRequest = (error: string) => jsonNoStore({ error }, 400)

/**
 * Lee el cuerpo JSON y lo valida con zod. Si algo falla devuelve la respuesta 400 ya armada: `invalid_json`, o
 * solo el primer mensaje y campo (no se devuelve el valor que mandó la persona ni el token).
 */
export async function parseJsonBody<S extends z.ZodType>(
  request: Request,
  schema: S,
): Promise<{ data: z.output<S>; response?: undefined } | { data?: undefined; response: Response }> {
  let json: unknown
  try {
    json = await request.json()
  } catch {
    return { response: badRequest('invalid_json') }
  }

  const parsed = schema.safeParse(json)
  if (!parsed.success) {
    const issue = parsed.error.issues[0]
    return { response: badRequest(issue ? `${String(issue.path[0] ?? 'body')}: ${issue.message}` : 'invalid_body') }
  }
  return { data: parsed.data }
}
