'use client'

import { useActionState, useRef } from 'react'
import { Field } from './field'
import { FormMessage } from './form-message'
import { IDLE_FORM_STATE, type FormAction } from './form-state'
import { SubmitButton } from './submit-button'
import { useFocusFirstError } from './use-focus-first-error'

interface ContactFormProps {
  action: FormAction
  phone: string
  email: string
}

/** Teléfono y email: lo único de "Mis datos" que el socio cambia solo. */
export function ContactForm({ action, phone, email }: ContactFormProps) {
  const [state, formAction] = useActionState(action, IDLE_FORM_STATE)
  const formRef = useRef<HTMLFormElement>(null)
  useFocusFirstError(formRef, state)

  // Si hubo error se conserva lo que escribió; si no, lo guardado.
  const phoneValue = state.values?.phone ?? phone
  const emailValue = state.values?.email ?? email

  return (
    <form ref={formRef} action={formAction} method="post" noValidate className="space-y-5">
      <Field
        label="Teléfono"
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        defaultValue={phoneValue}
        key={`phone-${phoneValue}`}
        hint="Con código de área. Por ejemplo: 11 5555 5555."
        error={state.fieldErrors?.phone}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        defaultValue={emailValue}
        key={`email-${emailValue}`}
        hint="A este email te llega el código para volver a entrar."
        error={state.fieldErrors?.email}
      />
      <FormMessage state={state} />
      <SubmitButton>Guardar cambios</SubmitButton>
    </form>
  )
}
