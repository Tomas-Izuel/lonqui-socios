'use client'

import { redeemInputSchema, REDEEM_MESSAGES, type RedeemInput } from '@lonqui/core'
import { CircleAlert } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Field } from '@/views/perfil/field'
import { Button } from '@/views/ui/button'
import { Reveal } from '@/views/ui/reveal'
import { Surface } from '@/views/ui/surface'
import { redeemInvitation } from './access-api'
import { cleanDni, toFieldErrors } from './access-errors'
import { CheckboxField } from './checkbox-field'
import { isBlockedStatus, RedeemBlocked, type BlockedStatus } from './redeem-blocked'
import { TermsLink } from './terms-sheet'
import { FIRST_INVALID, STAGE_HEADING, useSubmitFocus } from './use-submit-focus'

interface Values {
  firstName: string
  lastName: string
  personDni: string
  phone: string
  checkDni: string
  terms: boolean
}

const EMPTY_VALUES: Values = { firstName: '', lastName: '', personDni: '', phone: '', checkDni: '', terms: false }

interface RedeemFormProps {
  /** El token vive solo acá, en memoria: ni en la URL, ni en storage, ni en un log. */
  token: string
}

/**
 * Bienvenida y canje en dos pasos posibles. El `GET` a `/entrar` no consumió nada: el token se gasta
 * recién cuando la persona toca el botón y esta pantalla lo manda en el cuerpo de un `POST`.
 *
 * 1. Bienvenida sin campos: "Continuar" manda solo `{ token }`. Un enlace de ingreso (volver a
 *    entrar) entra con ese único toque y nunca ve el formulario de datos.
 * 2. Si el servidor dice `missing_data` es una invitación y falta crear la cuenta: recién ahí se
 *    muestran los datos y el segundo envío los manda todos juntos con el token.
 *
 * El cliente no adivina el propósito del token: decide el servidor. Quien se pasa a otro enlace
 * (cambia el fragmento) reinicia todo, porque el padre le pone `key={token}`.
 */
export function RedeemForm({ token }: RedeemFormProps) {
  const router = useRouter()
  const [values, setValues] = useState<Values>(EMPTY_VALUES)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)
  // El servidor decide si hace falta el DNI de un socio de la invitación: se muestra recién cuando lo pide.
  const [needsCheckDni, setNeedsCheckDni] = useState(false)
  // Los datos de la cuenta nueva solo aparecen si el servidor los pide (`missing_data`).
  const [showDetails, setShowDetails] = useState(false)
  const [blocked, setBlocked] = useState<BlockedStatus | null>(null)
  const [pending, setPending] = useState(false)
  const [entering, setEntering] = useState(false)

  const stageRef = useRef<HTMLDivElement>(null)
  const focusAfterRender = useSubmitFocus(stageRef)

  const setText = (field: Exclude<keyof Values, 'terms'>) => (event: ChangeEvent<HTMLInputElement>) => {
    const value = field === 'personDni' || field === 'checkDni' ? cleanDni(event.target.value) : event.target.value
    setValues((current) => ({ ...current, [field]: value }))
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (pending) return
    setFormError(null)

    const checkDni = values.checkDni.trim()
    const payload: RedeemInput = {
      token,
      // Sin datos de cuenta el servidor ignora estos campos: solo van cuando se pidieron.
      ...(showDetails
        ? {
            firstName: values.firstName,
            lastName: values.lastName,
            personDni: values.personDni,
            termsAccepted: values.terms,
            ...(values.phone.trim() ? { phone: values.phone } : {}),
          }
        : { termsAccepted: false }),
      ...(needsCheckDni && checkDni ? { checkDni } : {}),
    }

    // Solo el formulario de datos se valida en el cliente: en la bienvenida decide el servidor.
    const found: Record<string, string> = {}
    if (showDetails) {
      if (!values.firstName.trim()) found.firstName = 'Escribí tu nombre.'
      if (!values.lastName.trim()) found.lastName = 'Escribí tu apellido.'
      if (!values.personDni.trim()) found.personDni = 'Escribí tu DNI, sin puntos.'
      if (!values.terms) found.terms = 'Para continuar tenés que aceptar los términos.'
    }
    const parsed = redeemInputSchema.safeParse(payload)
    // Un DNI de verificación mal escrito se avisa acá: mandarlo así daría un 400 sin sentido.
    const nextErrors = { ...(parsed.success ? {} : toFieldErrors(parsed.error)), ...found }
    // El enlace en sí se valida arriba; un problema acá no es de ningún campo.
    delete nextErrors.token

    if (Object.keys(nextErrors).length > 0 || !parsed.success) {
      setErrors(nextErrors)
      focusAfterRender(FIRST_INVALID)
      return
    }
    setErrors({})

    setPending(true)
    const status = await redeemInvitation(parsed.data)

    if (status === 'ok') {
      // No se apaga `pending`: el botón sigue en "cargando" hasta que la navegación reemplaza la pantalla.
      setEntering(true)
      router.replace('/')
      router.refresh()
      return
    }

    if (isBlockedStatus(status)) {
      // Con este enlace ya no hay nada más que hacer: los datos tipeados no tienen por qué quedarse en memoria.
      setValues(EMPTY_VALUES)
      setBlocked(status)
      setPending(false)
      return
    }

    switch (status) {
      case 'dni_required':
        setNeedsCheckDni(true)
        focusAfterRender('[name="checkDni"]')
        break
      case 'dni_mismatch':
        setNeedsCheckDni(true)
        setErrors({ checkDni: REDEEM_MESSAGES.dni_mismatch })
        focusAfterRender(FIRST_INVALID)
        break
      case 'missing_data':
        if (!showDetails) {
          // Es una invitación y falta crear la cuenta: se piden los datos.
          setShowDetails(true)
          focusAfterRender(STAGE_HEADING)
        } else {
          setFormError(REDEEM_MESSAGES.missing_data)
        }
        break
      case 'self_dni_mismatch':
        setErrors({ personDni: REDEEM_MESSAGES.self_dni_mismatch })
        focusAfterRender(FIRST_INVALID)
        break
      default:
        // rate_limited y error: se puede reintentar con lo que ya está escrito.
        setFormError(REDEEM_MESSAGES[status])
    }
    setPending(false)
  }

  if (blocked) return <RedeemBlocked status={blocked} />

  const checkDniField = needsCheckDni ? (
    <Field
      label="DNI de uno de los socios de la invitación"
      name="checkDni"
      inputMode="numeric"
      autoComplete="off"
      enterKeyHint={showDetails ? 'next' : 'go'}
      value={values.checkDni}
      onChange={setText('checkDni')}
      hint={errors.checkDni ? undefined : REDEEM_MESSAGES.dni_required}
      error={errors.checkDni}
    />
  ) : null

  const form = (
    <form method="post" noValidate onSubmit={onSubmit} className="space-y-5">
      {showDetails ? (
        <>
          <Field
            label="Nombre"
            name="firstName"
            autoComplete="given-name"
            autoCapitalize="words"
            enterKeyHint="next"
            value={values.firstName}
            onChange={setText('firstName')}
            error={errors.firstName}
          />
          <Field
            label="Apellido"
            name="lastName"
            autoComplete="family-name"
            autoCapitalize="words"
            enterKeyHint="next"
            value={values.lastName}
            onChange={setText('lastName')}
            error={errors.lastName}
          />
          <Field
            label="Tu DNI"
            name="personDni"
            inputMode="numeric"
            autoComplete="off"
            enterKeyHint="next"
            value={values.personDni}
            onChange={setText('personDni')}
            hint="Sin puntos. Por ejemplo: 12345678."
            error={errors.personDni}
          />
          {checkDniField}
          <Field
            label="Teléfono (opcional)"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="done"
            value={values.phone}
            onChange={setText('phone')}
            hint="Con código de área. Por ejemplo: 11 5555 5555."
            error={errors.phone}
          />

          <div>
            <CheckboxField
              name="terms"
              checked={values.terms}
              onChange={(event) => setValues((current) => ({ ...current, terms: event.target.checked }))}
              error={errors.terms}
            >
              Acepto los términos y el uso de mis datos.
            </CheckboxField>
            <TermsLink />
          </div>
        </>
      ) : (
        checkDniField
      )}

      {formError ? (
        <p role="alert" className="flex items-start gap-2 text-[15px] font-medium text-accent-text">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
          <span>{formError}</span>
        </p>
      ) : null}

      <Button type="submit" size="lg" fullWidth loading={pending}>
        {showDetails ? 'Empezar' : 'Continuar'}
      </Button>
      {entering ? (
        <p role="status" className="sr-only">
          Entrando a tu cuenta…
        </p>
      ) : null}
    </form>
  )

  return (
    <Reveal>
      <div ref={stageRef}>
        <h1
          tabIndex={-1}
          data-stage-heading=""
          className="mt-8 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-ink outline-none"
        >
          Te damos la bienvenida
        </h1>
        <p className="mt-3 text-base text-ink-soft">
          {showDetails ? 'Completá tus datos para empezar. Lo hacés una sola vez.' : 'Tocá continuar para entrar al club.'}
        </p>

        {showDetails || needsCheckDni ? <Surface className="mt-8">{form}</Surface> : <div className="mt-8">{form}</div>}
      </div>
    </Reveal>
  )
}
