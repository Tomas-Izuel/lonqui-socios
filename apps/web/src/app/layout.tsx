import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import { cookies } from 'next/headers'
import { MOTION_COOKIE, MOTION_COOKIE_REDUCED } from '@/lib/motion'
import { MotionPreferenceProvider } from '@/views/shell/motion-preference'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' })

export const metadata: Metadata = {
  title: 'Club Naranja y Blanco — Socios',
  description: 'La app de los socios del Club Naranja y Blanco: tu cuota, tu QR de ingreso y tus asistencias.',
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FFFFFF',
  viewportFit: 'cover',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // La opción propia de movimiento reducido viaja en cookie para que el <html>
  // salga con data-motion desde el primer byte, sin parpadeo.
  const reduced = (await cookies()).get(MOTION_COOKIE)?.value === MOTION_COOKIE_REDUCED

  return (
    <html lang="es-AR" className={geist.variable} data-motion={reduced ? 'reduced' : undefined}>
      <body>
        <MotionPreferenceProvider initialUserReduced={reduced}>{children}</MotionPreferenceProvider>
      </body>
    </html>
  )
}
