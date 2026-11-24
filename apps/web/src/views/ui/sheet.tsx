'use client'

import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useEffect, useId, useRef, useSyncExternalStore, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/lib/cn'
import { TRANSITION_SHEET_IN, TRANSITION_SHEET_OUT } from '@/lib/motion'

const noopSubscribe = () => () => {}
/** true recién en el cliente: el portal necesita `document`. */
const useIsClient = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

interface SheetProps {
  open: boolean
  onClose: () => void
  /** Título visible y nombre accesible del diálogo. */
  title: string
  children: ReactNode
  /**
   * 'slide' sube desde el borde inferior; 'grow' nace desde un punto (el botón
   * que la abrió) con escala. Con movimiento reducido ambas aparecen con un fade.
   */
  variant?: 'slide' | 'grow'
  /** Solo 'grow': origen vertical de la escala, como valor CSS. Por defecto, sobre la barra píldora. */
  growOriginY?: string
  closeLabel?: string
  /** Clases extra del panel (por ejemplo `bg-white` o un `max-h`). */
  className?: string
  /**
   * Elemento al que vuelve el foco al cerrar. Safari iOS no enfoca un botón al tocarlo, así que
   * `document.activeElement` al abrir es `body`: el abridor guarda acá su propio nodo.
   */
  returnFocusRef?: RefObject<HTMLElement | null> | undefined
}

/**
 * Hoja inferior genérica: diálogo modal con foco atrapado, Escape para cerrar,
 * fondo bloqueado y foco devuelto a quien la abrió. El contenido solo existe
 * mientras está abierta, así que su estado interno se reinicia al cerrar.
 */
export function Sheet({
  open,
  onClose,
  title,
  children,
  variant = 'slide',
  growOriginY = 'calc(100% - 50px - var(--safe-bottom))',
  closeLabel = 'Cerrar',
  className,
  returnFocusRef,
}: SheetProps) {
  const isClient = useIsClient()
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    if (!open) return

    // Se lee al abrir: el abridor ya guardó su nodo antes de poner `open` en true.
    const opener = returnFocusRef?.current ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null)

    // Bloqueo del scroll de fondo, sin que la página salte cuando desaparece la barra de scroll (escritorio).
    const { overflow, paddingRight } = document.body.style
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`

    panelRef.current?.focus({ preventScroll: true })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      const first = items[0]
      const last = items[items.length - 1]
      if (!first || !last) {
        event.preventDefault()
        return
      }
      const active = document.activeElement
      // El foco puede haber caído en `body` (por ejemplo, el botón enfocado se deshabilitó): sin esto el
      // siguiente Tab saldría al contenido de atrás, que no está inerte.
      if (!active || !panelRef.current.contains(active)) {
        event.preventDefault()
        ;(event.shiftKey ? last : first).focus()
      } else if (event.shiftKey && (active === first || active === panelRef.current)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [open, returnFocusRef])

  if (!isClient) return null

  const hidden = variant === 'grow' ? { scale: 0.14, opacity: 0 } : { y: '100%' }
  const shown = variant === 'grow' ? { scale: 1, opacity: 1 } : { y: 0 }

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="sheet"
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.2 } }}
          exit={{ opacity: 0, transition: { duration: 0.26 } }}
        >
          <div aria-hidden="true" className="absolute inset-0 bg-ink/45" onClick={onClose} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto flex w-full max-w-[480px]">
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              tabIndex={-1}
              initial={hidden}
              animate={{ ...shown, transition: TRANSITION_SHEET_IN }}
              exit={{ ...hidden, transition: TRANSITION_SHEET_OUT }}
              style={variant === 'grow' ? { transformOrigin: `50% ${growOriginY}` } : undefined}
              className={cn(
                'pointer-events-auto max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-sheet bg-surface px-5 pb-[calc(var(--safe-bottom)+24px)] pt-3 shadow-sheet outline-none',
                className,
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <h2 id={titleId} className="text-xl font-semibold tracking-[-0.02em] text-ink">
                  {title}
                </h2>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={closeLabel}
                  className="-mr-3 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-hover active:bg-hover"
                >
                  <X aria-hidden="true" className="size-6" strokeWidth={1.75} />
                </button>
              </div>
              {children}
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
