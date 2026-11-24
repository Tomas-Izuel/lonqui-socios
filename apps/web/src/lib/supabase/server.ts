import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import type { Database } from '@lonqui/core'
import { publicConfig } from './config'
import { hardenCookieOptions, isSessionCookie, SESSION_COOKIE_NAME } from './cookies'

/**
 * Cliente de Supabase con la sesión del socio (cookies de la request). Es el que usan los adaptadores
 * y el canje: así `auth.uid()` en Postgres es la persona. Uno nuevo por pedido, nunca compartido.
 */
export async function createSessionClient() {
  const store = await cookies()
  const { url, publishableKey } = publicConfig()

  return createServerClient<Database>(url, publishableKey, {
    cookieOptions: { name: SESSION_COOKIE_NAME },
    cookies: {
      getAll: () => store.getAll(),
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            store.set(name, value, hardenCookieOptions(options))
          }
        } catch {
          // Un Server Component no puede escribir cookies: el refresco ya lo hizo proxy.ts.
        }
      },
    },
  })
}

type PendingCookie = { name: string; value: string; options: Parameters<typeof hardenCookieOptions>[0] }

/**
 * Cliente con la sesión en un almacén EN MEMORIA, sin tocar el `cookies()` real. Lo usa el canje para hacer
 * `verifyOtp` ANTES de consumir el token (00 §4.A.5, A1): si el consumo no da ok, el almacén se descarta y el
 * navegador no se entera; si da ok, `commit()` copia las cookies al `cookies()` real con las opciones endurecidas.
 * Arranca vacío a propósito: la sesión previa del navegador no se toca hasta el `commit`.
 */
export function createMemorySessionClient() {
  const { url, publishableKey } = publicConfig()
  const jar = new Map<string, PendingCookie>()

  const client = createServerClient<Database>(url, publishableKey, {
    cookieOptions: { name: SESSION_COOKIE_NAME },
    cookies: {
      getAll: () => [...jar.values()].map(({ name, value }) => ({ name, value })),
      setAll(cookiesToSet) {
        for (const c of cookiesToSet) {
          if (c.options?.maxAge === 0 || c.value === '') jar.delete(c.name)
          else jar.set(c.name, c)
        }
      },
    },
  })

  /** Copia la sesión al `cookies()` real. Borra fragmentos viejos de la sesión anterior que ya no existan. */
  async function commit(): Promise<void> {
    const store = await cookies()
    for (const { name } of store.getAll()) {
      if (isSessionCookie(name) && !jar.has(name)) {
        store.set(name, '', hardenCookieOptions({ maxAge: 0 }))
      }
    }
    for (const { name, value, options } of jar.values()) {
      store.set(name, value, hardenCookieOptions(options))
    }
  }

  return { client, commit }
}
