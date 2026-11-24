'use client'

import type { ReactNode } from 'react'
import { useFormStatus } from 'react-dom'
import { Button, type ButtonVariant } from '@/views/ui/button'

/** Botón de envío: toma el "enviando" del formulario que lo contiene, sin prop drilling. */
export function SubmitButton({
  children,
  variant = 'primary',
  size = 'lg',
  fullWidth = true,
}: {
  children: ReactNode
  variant?: ButtonVariant
  size?: 'md' | 'lg'
  fullWidth?: boolean
}) {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" variant={variant} size={size} fullWidth={fullWidth} loading={pending}>
      {children}
    </Button>
  )
}
