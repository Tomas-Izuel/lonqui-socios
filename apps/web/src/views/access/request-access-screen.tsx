'use client'

import { accessRequestInputSchema, REDEEM_MESSAGES } from '@lonqui/core'
import { Check, CircleAlert, Plus } from 'lucide-react'
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Field } from '@/views/perfil/field'
import { Button, ButtonLink } from '@/views/ui/button'
import { Reveal } from '@/views/ui/reveal'
import { Surface } from '@/views/ui/surface'
import { AccessFrame, NoScriptNotice } from './access-frame'
import { submitAccessRequest, type AccessRequestOutcome } from './access-api'
import { cleanDni, toFieldErrors } from './access-errors'
import { SelectField } from './select-field'
import { TextAreaField } from './textarea-field'
import { TurnstileWidget } from './turnstile-widget'
import { FIRST_INVALID, useSubmitFocus } from './use-submit-focus'

const MAX_PEOPLE = 10

type Relationship = 'self' | 'guardian'

interface Person {
  /** Clave estable de la fila: quitar una del medio no puede cambiar de dueño los valores de las otras. */
  key: number
  firstName: string
  lastName: string
  dni: string
  relationship: Relationship
}

interface Applicant {
  firstName: string
  lastName: string
  dni: string
  phone: string
  email: string
  message: string
}

const EMPTY_APPLICANT: Applicant = { firstName: '', lastName: '', dni: '', phone: '', email: '', message: '' }

const newPerson = (key: number, relationship: Relationship): Person => ({
  key,
  firstName: '',
  lastName: '',
  dni: '',
  relationship,
})

const OUTCOME_MESSAGES: Record<Exclude<AccessRequestOutcome, 'received'>, string> = {
  rate_limited: REDEEM_MESSAGES.rate_limited,
  invalid: 'No pudimos validar tu pedido. Revisá los datos, repetí la verificación e intentá de nuevo.',
  error: 'No pudimos enviar tu pedido. Revisá tu conexión e intentá de nuevo.',
}

interface RequestAccessScreenProps {
  /** Clave pública de Turnstile (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`). Sin ella no hay forma de enviar. */
  turnstileSiteKey: string | undefined
}

/**
 * "Pedí acceso": para quien no tiene invitación. No crea ninguna cuenta; la Comisión lo revisa y,
 * si corresponde, manda una invitación. La respuesta de éxito es siempre la misma y nunca dice si
 * un DNI figura en el padrón.
 */
export function RequestAccessScreen({ turnstileSiteKey }: RequestAccessScreenProps) {
  const [applicant, setApplicant] = useState<Applicant>(EMPTY_APPLICANT)
  const nextKey = useRef(1)
  const [people, setPeople] = useState<Person[]>(() => [newPerson(0, 'self')])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [captchaToken, setCaptchaToken] = useState<string | null>(null)
  const [captchaReset, setCaptchaReset] = useState(0)
  const [pending, setPending] = useState(false)
  const [done, setDone] = useState(false)

  const formRef = useRef<HTMLFormElement>(null)
  const focusAfterRender = useSubmitFocus(formRef)
  const doneHeadingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    // Al desmontarse el formulario el foco se perdería: pasa a la confirmación.
    if (done) doneHeadingRef.current?.focus()
  }, [done])

  const setApplicantField = (field: keyof Applicant) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = field === 'dni' ? cleanDni(event.target.value) : event.target.value
    setApplicant((current) => ({ ...current, [field]: value }))
  }

  const updatePerson = (key: number, patch: Partial<Person>) =>
    setPeople((current) => current.map((person) => (person.key === key ? { ...person, ...patch } : person)))

  const addPerson = () => {
    setPeople((current) => [...current, newPerson(nextKey.current++, 'guardian')])
  }

  const removePerson = (key: number) => setPeople((current) => current.filter((person) => person.key !== key))

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (pending || !captchaToken) return
    setFormError(null)

    // Quien marca "Soy yo" no repite sus datos: se toman de arriba.
    const payload = {
      ...applicant,
      people: people.map((person) =>
        person.relationship === 'self'
          ? { firstName: applicant.firstName, lastName: applicant.lastName, dni: applicant.dni, relationship: 'self' as const }
          : { firstName: person.firstName, lastName: person.lastName, dni: person.dni, relationship: 'guardian' as const },
      ),
      captchaToken,
    }
    const parsed = accessRequestInputSchema.safeParse(payload)
    const found = parsed.success ? {} : toFieldErrors(parsed.error)

    const nextErrors: Record<string, string> = {}
    for (const [key, message] of Object.entries(found)) {
      // Un error en la fila "Soy yo" es en realidad de los datos de arriba, que ya tienen el suyo.
      const row = /^people\.(\d+)\./.exec(key)
      if (row && people[Number(row[1])]?.relationship === 'self') continue
      nextErrors[key] = message
    }
    let seenSelf = false
    people.forEach((person, index) => {
      if (person.relationship !== 'self') return
      if (seenSelf) nextErrors[`people.${index}.relationship`] = 'Solo una persona puede ser "Soy yo".'
      seenSelf = true
    })

    if (Object.keys(nextErrors).length > 0 || !parsed.success) {
      setErrors(nextErrors)
      focusAfterRender(FIRST_INVALID)
      return
    }
    setErrors({})

    setPending(true)
    const outcome = await submitAccessRequest(parsed.data)
    if (outcome === 'received') {
      // Los datos personales no se quedan en memoria una vez enviados.
      setApplicant(EMPTY_APPLICANT)
      setPeople([newPerson(0, 'self')])
      setDone(true)
      setPending(false)
      return
    }
    setFormError(OUTCOME_MESSAGES[outcome])
    // El token de Turnstile es de un solo uso: tras un intento hay que pedir otro.
    setCaptchaToken(null)
    setCaptchaReset((n) => n + 1)
    setPending(false)
  }

  if (done) {
    return (
      <AccessFrame>
        <Reveal>
          <section aria-labelledby="recibido" className="mt-8">
            <h1
              id="recibido"
              ref={doneHeadingRef}
              tabIndex={-1}
              className="text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-ink outline-none"
            >
              <Check aria-hidden="true" className="mr-2 inline size-8 align-[-0.1em]" strokeWidth={2.25} />
              Recibimos tu pedido
            </h1>
            <p role="status" className="mt-3 text-base text-ink-soft">
              La Comisión te va a escribir.
            </p>
            <p className="mt-3 text-base text-ink-soft">No hace falta que hagas nada más. Ya podés cerrar esta pantalla.</p>
          </section>
        </Reveal>
      </AccessFrame>
    )
  }

  const canAddPerson = people.length < MAX_PEOPLE
  const reasonId = 'enviar-motivo'

  return (
    <AccessFrame>
      <Reveal>
        <h1 className="mt-8 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">Pedí acceso</h1>
        <p className="mt-3 text-base text-ink-soft">
          Si todavía no tenés una invitación, dejanos tus datos y la Comisión te escribe.
        </p>
        <NoScriptNotice />

        <form ref={formRef} method="post" noValidate onSubmit={onSubmit} className="mt-8 space-y-8">
          <section aria-labelledby="tus-datos">
            <h2 id="tus-datos" className="mb-3 px-1 text-lg font-semibold tracking-[-0.02em] text-ink">
              Tus datos
            </h2>
            <Surface className="space-y-5">
              <Field
                label="Nombre"
                name="firstName"
                autoComplete="given-name"
                autoCapitalize="words"
                enterKeyHint="next"
                value={applicant.firstName}
                onChange={setApplicantField('firstName')}
                error={errors.firstName}
              />
              <Field
                label="Apellido"
                name="lastName"
                autoComplete="family-name"
                autoCapitalize="words"
                enterKeyHint="next"
                value={applicant.lastName}
                onChange={setApplicantField('lastName')}
                error={errors.lastName}
              />
              <Field
                label="DNI"
                name="dni"
                inputMode="numeric"
                autoComplete="off"
                enterKeyHint="next"
                value={applicant.dni}
                onChange={setApplicantField('dni')}
                hint="Sin puntos. Por ejemplo: 12345678."
                error={errors.dni}
              />
              <Field
                label="Teléfono"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                enterKeyHint="next"
                value={applicant.phone}
                onChange={setApplicantField('phone')}
                hint="Con código de área. Por ejemplo: 11 5555 5555."
                error={errors.phone}
              />
              <Field
                label="Email (opcional)"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                value={applicant.email}
                onChange={setApplicantField('email')}
                error={errors.email}
              />
              <TextAreaField
                label="Mensaje (opcional)"
                name="message"
                rows={3}
                autoComplete="off"
                value={applicant.message}
                onChange={setApplicantField('message')}
                hint="Si querés contarle algo a la Comisión."
                error={errors.message}
              />
            </Surface>
          </section>

          <section aria-labelledby="a-quien">
            <h2 id="a-quien" className="px-1 text-lg font-semibold tracking-[-0.02em] text-ink">
              A quién querés ver
            </h2>
            <p className="mb-3 mt-1 px-1 text-base text-ink-soft">
              Vos, tus hijos o un menor a tu cargo. Sumá una persona por cada uno.
            </p>
            <Surface>
              <ul className="space-y-6">
                {people.map((person, index) => {
                  const scope = `people.${index}`
                  const titleId = `persona-${person.key}`
                  return (
                    <li key={person.key} className={index > 0 ? 'border-t border-line pt-6' : undefined}>
                      <div role="group" aria-labelledby={titleId} className="space-y-5">
                        <div className="flex items-center justify-between gap-3">
                          <h3 id={titleId} className="text-[15px] font-semibold text-ink">
                            Persona <span className="num">{index + 1}</span>
                          </h3>
                          {people.length > 1 ? (
                            <Button
                              variant="link"
                              aria-label={`Quitar a la persona ${index + 1}`}
                              onClick={() => removePerson(person.key)}
                            >
                              Quitar
                            </Button>
                          ) : null}
                        </div>

                        <SelectField
                          label="¿Quién es?"
                          name={`${scope}.relationship`}
                          value={person.relationship}
                          onChange={(event) => updatePerson(person.key, { relationship: event.target.value as Relationship })}
                          error={errors[`${scope}.relationship`]}
                        >
                          <option value="self">Soy yo</option>
                          <option value="guardian">Es mi hijo o hija o un menor a mi cargo</option>
                        </SelectField>

                        {person.relationship === 'self' ? (
                          <p className="text-sm text-ink-soft">Usamos tus datos de arriba.</p>
                        ) : (
                          <>
                            <Field
                              label="Nombre"
                              name={`${scope}.firstName`}
                              autoComplete="off"
                              autoCapitalize="words"
                              enterKeyHint="next"
                              value={person.firstName}
                              onChange={(event) => updatePerson(person.key, { firstName: event.target.value })}
                              error={errors[`${scope}.firstName`]}
                            />
                            <Field
                              label="Apellido"
                              name={`${scope}.lastName`}
                              autoComplete="off"
                              autoCapitalize="words"
                              enterKeyHint="next"
                              value={person.lastName}
                              onChange={(event) => updatePerson(person.key, { lastName: event.target.value })}
                              error={errors[`${scope}.lastName`]}
                            />
                            <Field
                              label="DNI (opcional)"
                              name={`${scope}.dni`}
                              inputMode="numeric"
                              autoComplete="off"
                              enterKeyHint="next"
                              value={person.dni}
                              onChange={(event) => updatePerson(person.key, { dni: cleanDni(event.target.value) })}
                              hint="Si lo tenés a mano, ayuda a encontrarlo más rápido."
                              error={errors[`${scope}.dni`]}
                            />
                          </>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-6">
                {canAddPerson ? (
                  <Button variant="quiet" fullWidth onClick={addPerson}>
                    <Plus aria-hidden="true" className="size-5" strokeWidth={1.75} />
                    Agregar a otra persona
                  </Button>
                ) : (
                  <p className="text-sm text-ink-soft">
                    Llegaste al máximo de <span className="num">{MAX_PEOPLE}</span> personas. Si falta alguien, avisale a la Comisión.
                  </p>
                )}
              </div>
            </Surface>
          </section>

          <section aria-labelledby="verificacion">
            <h2 id="verificacion" className="mb-3 px-1 text-lg font-semibold tracking-[-0.02em] text-ink">
              Verificación
            </h2>
            <TurnstileWidget siteKey={turnstileSiteKey} onToken={setCaptchaToken} resetKey={captchaReset} />
          </section>

          <div>
            {formError ? (
              <p role="alert" className="mb-4 flex items-start gap-2 text-[15px] font-medium text-accent-text">
                <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
                <span>{formError}</span>
              </p>
            ) : null}
            <Button
              type="submit"
              size="lg"
              fullWidth
              loading={pending}
              disabled={!captchaToken && !pending}
              aria-describedby={captchaToken ? undefined : reasonId}
            >
              Enviar pedido
            </Button>
            {captchaToken ? null : (
              <p id={reasonId} className="mt-3 text-center text-sm text-ink-soft">
                Para enviar, primero completá la verificación de arriba.
              </p>
            )}
            <div className="mt-2 flex justify-center">
              <ButtonLink href="/entrar" variant="link">
                Volver
              </ButtonLink>
            </div>
          </div>
        </form>
      </Reveal>
    </AccessFrame>
  )
}
