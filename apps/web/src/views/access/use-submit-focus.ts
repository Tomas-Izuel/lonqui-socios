'use client'

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'

/**
 * Mueve el foco a un elemento del contenedor DESPUÉS del próximo render. El que llama pide el foco
 * con un selector en el mismo handler que guarda los errores: así `aria-invalid` ya está puesto
 * cuando el foco llega y el lector de pantalla lee el campo con su mensaje.
 */
export function useSubmitFocus(containerRef: RefObject<HTMLElement | null>) {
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

export const FIRST_INVALID = '[aria-invalid="true"]'
export const STAGE_HEADING = '[data-stage-heading]'
