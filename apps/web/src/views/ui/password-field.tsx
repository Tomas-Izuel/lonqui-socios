'use client'

import { Eye, EyeOff } from 'lucide-react'
import { useState, type ComponentProps } from 'react'
import { Field } from './field'

type PasswordFieldProps = Omit<ComponentProps<typeof Field>, 'type' | 'trailing' | 'inputMode'>

/** Campo de contraseña con "mostrar/ocultar": en el celular nadie ve lo que tipea y se equivoca. */
export function PasswordField(props: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)

  return (
    <Field
      {...props}
      type={visible ? 'text' : 'password'}
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          aria-pressed={visible}
          className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-white/70 active:bg-white"
        >
          {visible ? (
            <EyeOff aria-hidden="true" className="size-5" strokeWidth={1.75} />
          ) : (
            <Eye aria-hidden="true" className="size-5" strokeWidth={1.75} />
          )}
        </button>
      }
    />
  )
}
