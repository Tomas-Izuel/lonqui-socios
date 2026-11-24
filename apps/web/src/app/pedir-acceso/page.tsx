import type { Metadata } from 'next'
import { RequestAccessScreen } from '@/views/access/request-access-screen'

export const metadata: Metadata = {
  title: 'Pedí acceso — Club Naranja y Blanco',
  robots: { index: false, follow: false },
}

export default function PedirAccesoPage() {
  // La clave es pública por diseño (va en el navegador); el secreto de Turnstile vive solo en el servidor.
  return <RequestAccessScreen turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} />
}
