'use client'

/**
 * Error del layout raíz. Reemplaza al layout entero, así que no tiene Tailwind, ni `next/font`, ni
 * el provider de movimiento: define su propio documento y usa la fuente del sistema. Los valores son
 * los de DESIGN.md (terreno #FAFAFA, tinta #111, tinta suave #5E5E5A, botón grafito en cápsula de 52px).
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="es-AR">
      <body
        style={{
          margin: 0,
          minHeight: '100dvh',
          background: '#FAFAFA',
          color: '#111111',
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
            margin: '0 auto',
            padding: 'calc(env(safe-area-inset-top, 0px) + 48px) 20px 40px',
          }}
        >
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.03em' }}>
            No pudimos cargar esta pantalla
          </h1>
          <p style={{ margin: '12px 0 0', color: '#5E5E5A' }}>
            Puede ser la señal. Tu cuenta y tus pagos no se tocaron. Probá de nuevo en un momento.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              marginTop: 24,
              width: '100%',
              minHeight: 52,
              border: 0,
              borderRadius: 999,
              background: '#111111',
              color: '#FFFFFF',
              fontFamily: 'inherit',
              fontSize: 16,
              fontWeight: 600,
              cursor: 'pointer',
              touchAction: 'manipulation',
            }}
          >
            Reintentar
          </button>
        </main>
      </body>
    </html>
  )
}
