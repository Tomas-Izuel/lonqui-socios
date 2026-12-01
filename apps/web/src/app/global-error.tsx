'use client'

import { ERROR_BODY, ERROR_RETRY, ERROR_TITLE } from '@/views/estados/error-copy'

/**
 * Error del layout raíz. Reemplaza al layout entero, así que no tiene Tailwind, ni `next/font`, ni
 * el provider de movimiento: define su propio documento y usa la fuente del sistema (Geist no está cargada
 * acá). Valores del mundo «Cristal tibio» con hex inline: campo durazno, lámina casi opaca (sin desenfoque: acá no
 * hay CSS) con tinta #1F1410 (15:1 o más) y botón pastilla naranja profundo con texto blanco (5.18:1 o más).
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="es-AR">
      <body
        style={{
          margin: 0,
          minHeight: '100dvh',
          background: 'linear-gradient(180deg, #FFFFFF, #FFF4EA 50%, #FFE9D6)',
          color: '#1F1410',
          fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
          fontSize: 16,
          lineHeight: 1.5,
          WebkitFontSmoothing: 'antialiased',
        }}
      >
        <main
          role="alert"
          style={{
            boxSizing: 'border-box',
            maxWidth: 480,
            padding: '32px 24px 24px',
            margin: 'calc(env(safe-area-inset-top, 0px) + 16px) auto 0',
            width: 'calc(100% - 32px)',
            background: 'rgba(255, 255, 255, 0.92)',
            border: '1px solid rgba(255, 255, 255, 0.9)',
            borderRadius: 32,
            boxShadow: '0 2px 6px rgba(122, 54, 12, 0.05), 0 18px 36px -16px rgba(122, 54, 12, 0.28)',
          }}
        >
          <h1 style={{ margin: 0, fontSize: 30, fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.03em' }}>
            {ERROR_TITLE}
          </h1>
          <p style={{ margin: '16px 0 0', fontWeight: 500 }}>{ERROR_BODY}</p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              marginTop: 24,
              width: '100%',
              minHeight: 56,
              border: 0,
              borderRadius: 999,
              background: 'linear-gradient(180deg, #C2410C, #AD3906)',
              color: '#FFFFFF',
              fontFamily: 'inherit',
              fontSize: 16,
              fontWeight: 600,
              cursor: 'pointer',
              touchAction: 'manipulation',
            }}
          >
            {ERROR_RETRY}
          </button>
        </main>
      </body>
    </html>
  )
}
