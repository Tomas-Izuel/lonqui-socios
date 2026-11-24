import type { Profile } from '@lonqui/core'
import { Lock } from 'lucide-react'
import { Reveal } from '@/views/ui/reveal'
import { ScreenHeader } from '@/views/ui/screen-header'
import { Surface } from '@/views/ui/surface'
import { ContactForm } from './contact-form'
import type { FormAction } from './form-state'

interface DatosScreenProps {
  profile: Profile
  updateContact: FormAction
}

/**
 * Mis datos. Lo que el socio puede cambiar (contacto) arriba y editable; lo que
 * fija el club (nombre, DNI, categoría) abajo, solo lectura y con la salida dicha.
 */
export function DatosScreen({ profile, updateContact }: DatosScreenProps) {
  const fixed = [
    { label: 'Nombre y apellido', value: `${profile.firstName} ${profile.lastName}`, measure: false },
    { label: 'DNI', value: profile.dniMasked, measure: true },
    { label: 'Categoría', value: profile.categoryName, measure: false },
  ]

  return (
    <>
      <ScreenHeader title="Mis datos" backHref="/perfil" />
      <Reveal className="space-y-8 px-5">
        <section aria-labelledby="contacto-titulo">
          <h2 id="contacto-titulo" className="mb-3 px-1 text-lg font-semibold tracking-[-0.02em] text-ink">
            Contacto
          </h2>
          <Surface>
            <ContactForm action={updateContact} phone={profile.phone} email={profile.email} />
          </Surface>
        </section>

        <section aria-labelledby="club-titulo">
          <h2 id="club-titulo" className="mb-3 px-1 text-lg font-semibold tracking-[-0.02em] text-ink">
            Datos que fija el club
          </h2>
          <Surface padded={false}>
            <dl className="divide-y divide-line">
              {fixed.map(({ label, value, measure }) => (
                <div key={label} className="px-5 py-3.5">
                  <dt className="text-sm text-ink-soft">{label}</dt>
                  <dd className={measure ? 'num mt-0.5 text-base font-semibold text-ink' : 'mt-0.5 text-base font-semibold text-ink'}>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </Surface>
          <p className="mt-3 flex items-start gap-2 px-1 text-sm text-ink-soft">
            <Lock aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
            <span>Para cambiarlo, hablá con la Comisión.</span>
          </p>
        </section>
      </Reveal>
    </>
  )
}
