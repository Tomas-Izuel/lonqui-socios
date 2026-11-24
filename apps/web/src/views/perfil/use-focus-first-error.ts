'use client'

import { useEffect, type RefObject } from 'react'
import type { FormState } from './form-state'

/** Al volver de un envío con errores de campo, el foco va al primer campo inválido. */
export function useFocusFirstError(formRef: RefObject<HTMLFormElement | null>, state: FormState) {
  useEffect(() => {
    if (state.status !== 'error' || !state.fieldErrors) return
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [formRef, state])
}
