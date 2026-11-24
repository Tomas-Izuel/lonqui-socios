import type { Metadata } from 'next'
import { RedeemScreen } from '@/views/access/redeem-screen'

export const metadata: Metadata = {
  title: 'Entrar — Club Naranja y Blanco',
  // El enlace de invitación trae el token en el fragmento: que nada de esta página salga como Referer.
  referrer: 'no-referrer',
  robots: { index: false, follow: false },
}

/**
 * Llegada por invitación. Página inerte: el servidor no lee el token (viaja en el fragmento,
 * `/entrar#t=…`) y el GET no consume nada. Sin scripts de terceros en esta ruta.
 */
export default function EntrarPage() {
  return <RedeemScreen />
}
