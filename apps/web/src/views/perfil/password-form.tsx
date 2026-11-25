'use client'

import { Check, Circle } from 'lucide-react'
import { useActionState, useRef, useState } from 'react'
import { ButtonLink } from '@/views/ui/button'
import { PasswordField } from '@/views/ui/password-field'
import { useFocusFirstInvalid } from '@/views/ui/use-focus'
import { FormMessage } from './form-message'
import { IDLE_FORM_STATE, type FormAction } from './form-state'
import { PASSWORD_MIN_LENGTH } from './password-rules'
import { SubmitButton } from './submit-button'

interface PasswordFormProps {
  /** 'create' si todavía no tiene contraseña; 'change' si ya la tiene. */
  mode: 'create' | 'change'
  action: FormAction
}

function Rule({ met, children }: { met: boolean; children: string }) {
  const Icon = met ? Check : Circle
  return (
    <li className={met ? 'flex items-center gap-2 font-semibold text-ink' : 'flex items-center gap-2 text-ink-soft'}>
      <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={met ? 2.25 : 1.75} />
      <span>
        {children}
        <span className="sr-only">{met ? ': se cumple' : ': todavía no se cumple'}</span>
      </span>
    </li>
  )
}

/**
 * Crear o cambiar la contraseña. Los campos son controlados a propósito: las
 * reglas se marcan mientras escribe y, si el servidor rechaza, lo escrito se
 * conserva (el estado de la acción nunca devuelve contraseñas).
 */
export function PasswordForm({ mode, action }: PasswordFormProps) {
  const [state, formAction] = useActionState(action, IDLE_FORM_STATE)
  const formRef = useRef<HTMLFormElement>(null)
  useFocusFirstInvalid(formRef, state, state.status === 'error' && Boolean(state.fieldErrors))

  const [current, setCurrent] = useState('')
  const [password, setPassword] = useState('')
  const [repeat, setRepeat] = useState('')

  if (state.status === 'success') {
    return (
      <div className="space-y-5">
        <FormMessage state={state} />
        <ButtonLink href="/perfil" variant="quiet" size="lg" fullWidth>
          Volver a Perfil
        </ButtonLink>
      </div>
    )
  }

  const creating = mode === 'create'
  const longEnough = password.length >= PASSWORD_MIN_LENGTH
  const matches = repeat.length > 0 && repeat === password

  return (
    <form ref={formRef} action={formAction} noValidate className="space-y-5">
      {!creating ? (
        <PasswordField
          label="Contraseña actual"
          name="currentPassword"
          autoComplete="current-password"
          value={current}
          onChange={(event) => setCurrent(event.target.value)}
          hint="¿No te acordás? Siempre podés entrar con un código por email."
          error={state.fieldErrors?.currentPassword}
        />
      ) : null}

      <PasswordField
        label="Contraseña nueva"
        name="newPassword"
        autoComplete="new-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        error={state.fieldErrors?.newPassword}
      />

      {creating ? (
        <PasswordField
          label="Repetí la contraseña"
          name="repeatPassword"
          autoComplete="new-password"
          value={repeat}
          onChange={(event) => setRepeat(event.target.value)}
          error={state.fieldErrors?.repeatPassword}
        />
      ) : null}

      <ul className="space-y-1.5 text-sm">
        <Rule met={longEnough}>{`Al menos ${PASSWORD_MIN_LENGTH} caracteres`}</Rule>
        {creating ? <Rule met={matches}>Las dos contraseñas son iguales</Rule> : null}
      </ul>

      <FormMessage state={state} />
      <SubmitButton>{creating ? 'Crear contraseña' : 'Cambiar contraseña'}</SubmitButton>
    </form>
  )
}
