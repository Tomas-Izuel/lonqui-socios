/** Lo que responden las acciones de escritura de la demo, que no guardan nada. */
export const DEMO_NOT_SAVED = 'En esta demostración no se guarda nada.'

/**
 * Modo demo: la app corre sin Supabase, sin sesión y sin pagos, solo con datos de muestra. Nunca puede convivir con
 * credenciales ni con un proyecto de Supabase: si hay `SUPABASE_SECRET_KEY` o `NEXT_PUBLIC_SUPABASE_URL` se corta acá,
 * que es por donde pasan el proxy, el guard y las acciones. Falla cerrado: mejor un 500 que esconder el login real.
 */
export function isDemoMode(): boolean {
  if (process.env.DEMO_MODE !== '1') return false
  if (process.env.SUPABASE_SECRET_KEY || process.env.NEXT_PUBLIC_SUPABASE_URL) {
    throw new Error(
      'DEMO_MODE=1 no puede convivir con SUPABASE_SECRET_KEY ni con NEXT_PUBLIC_SUPABASE_URL: sacalas de este entorno o sacá DEMO_MODE.',
    )
  }
  return true
}
