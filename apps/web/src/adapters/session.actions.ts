'use server'

import { redirect } from 'next/navigation'
import { createSessionClient } from '@/lib/supabase/server'

/** Cerrar sesión: solo este dispositivo (alcance local) y de vuelta a /entrar. Es lo único que cierra la sesión. */
export async function signOutAction(): Promise<void> {
  const supabase = await createSessionClient()
  await supabase.auth.signOut({ scope: 'local' })
  redirect('/entrar')
}
