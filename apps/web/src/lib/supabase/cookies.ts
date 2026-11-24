import type { CookieOptions } from '@supabase/ssr'

/**
 * Opciones de las cookies de sesión. `@supabase/ssr` usa `httpOnly: false` por defecto (SP1, punto 8);
 * como la app no usa Supabase desde el browser, la sesión es solo del servidor: HttpOnly siempre.
 *
 * - `secure` solo en producción: en http://localhost del desarrollo una cookie Secure no se guarda.
 * - `maxAge` se conserva (400 días, el tope de Chrome): la sesión no vence, solo "Cerrar sesión" la cierra.
 *   Una cookie de borrado trae `maxAge: 0` y también pasa por acá sin perderlo.
 */
export function hardenCookieOptions(options: CookieOptions | undefined): CookieOptions {
  return {
    ...options,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  }
}

/**
 * Nombre propio de la cookie de sesión de esta app. El backoffice usa el default `sb-<ref>-auth-token`; en
 * `localhost` (mismo host, otro puerto) las cookies se comparten y las dos apps se pisarían la sesión.
 * Se pasa como `cookieOptions.name` a TODOS los clientes (proxy, servidor, canje).
 */
export const SESSION_COOKIE_NAME = 'sb-socios-auth-token'

/** ¿Esta cookie es parte de la sesión (la base o un fragmento `.0`, `.1`...)? */
export function isSessionCookie(name: string): boolean {
  return name === SESSION_COOKIE_NAME || name.startsWith(`${SESSION_COOKIE_NAME}.`)
}
