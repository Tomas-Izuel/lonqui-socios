import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { isDemoMode } from '@/lib/demo'
import { publicConfig } from '@/lib/supabase/config'
import { hardenCookieOptions, SESSION_COOKIE_NAME } from '@/lib/supabase/cookies'

/**
 * Proxy (el middleware de Next 16): SOLO refresca la sesión de Supabase. Sin reglas de autorización y
 * sin redirecciones: quién puede ver qué lo deciden cada página y Postgres (RLS), no este archivo.
 */
export async function proxy(request: NextRequest) {
  // Demo: sin Supabase ni sesión. El ingreso no existe, así que /entrar y /pedir-acceso vuelven al inicio.
  if (isDemoMode()) {
    const { pathname } = request.nextUrl
    if (pathname.startsWith('/entrar') || pathname.startsWith('/pedir-acceso')) {
      const home = request.nextUrl.clone()
      home.pathname = '/'
      home.search = ''
      return NextResponse.redirect(home)
    }
    return NextResponse.next()
  }

  let response = NextResponse.next({ request })
  const { url, publishableKey } = publicConfig()

  const supabase = createServerClient(url, publishableKey, {
    cookieOptions: { name: SESSION_COOKIE_NAME },
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet, headers) {
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value)
        response = NextResponse.next({ request })
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, hardenCookieOptions(options))
        }
        // Cache-Control / Expires / Pragma: evitan que un CDN cachee una respuesta con la sesión.
        for (const [key, value] of Object.entries(headers)) response.headers.set(key, value)
      },
    },
  })

  // getClaims valida el JWT (no confía ciegas en la cookie) y refresca si venció.
  await supabase.auth.getClaims()

  return response
}

export const config = {
  // Sin estáticos ni /api/v1: esas rutas manejan su propia sesión y no necesitan el refresco previo.
  matcher: ['/((?!api/v1|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico|css|js|map|woff2?)$).*)'],
}
