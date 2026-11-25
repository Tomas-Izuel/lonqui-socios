'use client'

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'

export const FIRST_INVALID = '[aria-invalid="true"]'
export const STAGE_HEADING = '[data-stage-heading]'

/**
 * Mueve el foco a un elemento del contenedor DESPUÉS del próximo render. El que llama pide el foco
 * con un selector en el mismo handler que guarda los errores: así `aria-invalid` ya está puesto
 * cuando el foco llega y el lector de pantalla lee el campo con su mensaje.
 */
export function useFocusAfterRender(containerRef: RefObject<HTMLElement | null>) {
  const target = useRef<string | null>(null)
  const [tick, setTick] = useState(0)

  const focusAfterRender = useCallback((selector: string) => {
    target.current = selector
    setTick((n) => n + 1)
  }, [])

  useEffect(() => {
    if (!target.current) return
    containerRef.current?.querySelector<HTMLElement>(target.current)?.focus()
    target.current = null
  }, [tick, containerRef])

  return focusAfterRender
}

/**
 * Para formularios con Server Action: cuando vuelve un resultado nuevo con errores de campo
 * (`hasErrors`), el foco va al primer campo inválido. `result` es lo que cambia en cada envío.
 */
export function useFocusFirstInvalid(containerRef: RefObject<HTMLElement | null>, result: unknown, hasErrors: boolean) {
  useEffect(() => {
    if (!hasErrors) return
    containerRef.current?.querySelector<HTMLElement>(FIRST_INVALID)?.focus()
  }, [containerRef, result, hasErrors])
}
