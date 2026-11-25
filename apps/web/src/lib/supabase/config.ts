import { z } from 'zod'

/**
 * Lectura de variables de entorno con validación. Se valida al primer uso (no al importar), así
 * `next build` no exige claves y un faltante se ve como un error claro en el primer pedido.
 *
 * Los mensajes nombran la variable, nunca su valor.
 */

const publicSchema = z.object({
  url: z.url(),
  publishableKey: z.string().min(1),
})

/**
 * Claves de PRUEBA de Cloudflare Turnstile (`1x0000...` siempre pasa, `2x0000...` siempre falla, `3x0000...` desafío forzado).
 * Sirven en local; en producción anularían el captcha sin ningún error visible, así que se rechazan.
 */
const TURNSTILE_TEST_KEY = /^[123]x0{6,}/

const serverSchema = z
  .object({
    secretKey: z.string().min(1),
    turnstileSecretKey: z.string().min(1),
  })
  .superRefine((value, ctx) => {
    // Con el secreto real, una site key de prueba no verifica nada: el captcha falla cerrado. Alcanza con mirar el secreto.
    if (process.env.NODE_ENV === 'production' && TURNSTILE_TEST_KEY.test(value.turnstileSecretKey)) {
      ctx.addIssue({ code: 'custom', path: ['turnstileSecretKey'], message: 'clave de prueba en producción' })
    }
  })

function fail(scope: string, error: z.ZodError): never {
  const names = [...new Set(error.issues.map((i) => String(i.path[0])))].join(', ')
  throw new Error(`Configuración de ${scope} inválida o incompleta (${names}). Revisá .env.local / .env.example.`)
}

let publicCache: z.infer<typeof publicSchema> | undefined
let serverCache: z.infer<typeof serverSchema> | undefined

/** Variables que también viajan al browser (`NEXT_PUBLIC_*`). Las referencias son literales para que Next las inline. */
export function publicConfig() {
  if (publicCache) return publicCache
  const parsed = publicSchema.safeParse({
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    publishableKey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  })
  if (!parsed.success) fail('Supabase (pública)', parsed.error)
  publicCache = parsed.data
  return publicCache
}

/** Variables solo del servidor. Nunca importar esto desde código que llegue al browser. */
export function serverConfig() {
  if (serverCache) return serverCache
  const parsed = serverSchema.safeParse({
    secretKey: process.env.SUPABASE_SECRET_KEY,
    turnstileSecretKey: process.env.TURNSTILE_SECRET_KEY,
  })
  if (!parsed.success) fail('servidor', parsed.error)
  serverCache = parsed.data
  return serverCache
}
