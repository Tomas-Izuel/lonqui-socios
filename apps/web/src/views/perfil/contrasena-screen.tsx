import type { Profile } from '@lonqui/core'
import { Reveal } from '@/views/ui/reveal'
import { ScreenHeader } from '@/views/ui/screen-header'
import { Surface } from '@/views/ui/surface'
import type { FormAction } from './form-state'
import { PasswordForm } from './password-form'

interface ContrasenaScreenProps {
  profile: Profile
  createPassword: FormAction
  changePassword: FormAction
}

/** Contraseña: alternativa opcional al código por email. Dice primero que no hace falta. */
export function ContrasenaScreen({ profile, createPassword, changePassword }: ContrasenaScreenProps) {
  const has = profile.hasPassword

  return (
    <>
      <ScreenHeader title={has ? 'Cambiar contraseña' : 'Crear contraseña'} backHref="/perfil" />
      <Reveal className="space-y-5 px-5">
        <p className="px-1 text-base text-ink-soft">
          {has
            ? 'Con tu contraseña o con un código por email, como prefieras. Tu sesión no se cierra sola.'
            : 'Es opcional. Siempre podés entrar con un código que te llega por email, y tu sesión no se cierra sola. Con una contraseña entrás sin esperar el código.'}
        </p>
        <Surface>
          <PasswordForm mode={has ? 'change' : 'create'} action={has ? changePassword : createPassword} />
        </Surface>
      </Reveal>
    </>
  )
}
