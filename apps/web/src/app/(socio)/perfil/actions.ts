'use server'

import { redirect } from 'next/navigation'

/**
 * Cierra la sesión del socio. Hoy no hay sesión: solo resuelve y vuelve al inicio.
 * TODO(S3): reemplazar por signOut real (invalidar la sesión en Supabase y limpiar cookies).
 */
export async function signOutAction(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 400))
  redirect('/')
}
