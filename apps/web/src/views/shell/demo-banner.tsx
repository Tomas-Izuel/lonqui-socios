/** Franja fija arriba cuando la app corre como demo pública: cristal casi opaco con tinta (13px, 15:1 o más), discreta pero siempre a la vista. */
export function DemoBanner() {
  return (
    <div
      role="note"
      className="lq-glass lq-glass-strong sticky top-0 z-30 rounded-b-2xl border-t-0 px-5 pb-1.5 pt-[calc(env(safe-area-inset-top,0px)+6px)] text-center text-[13px] font-semibold leading-snug text-ink"
    >
      Demostración con datos de ejemplo · sin pagos todavía
    </div>
  )
}
