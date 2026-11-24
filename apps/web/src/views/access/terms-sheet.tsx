'use client'

import { useRef, useState } from 'react'
import { Button } from '@/views/ui/button'
import { Sheet } from '@/views/ui/sheet'

/**
 * "Leer los términos": un texto corto en la misma pantalla, en una hoja, para no mandar a la
 * persona a otra página (y no sacarla de `/entrar` con el token en memoria).
 * TODO(legal): el texto es provisorio; la Comisión (y la contadora, por los datos de menores)
 * tiene que validar el definitivo antes de salir a producción.
 */
export function TermsLink() {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <Button ref={triggerRef} variant="link" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        Leer los términos
      </Button>

      <Sheet open={open} onClose={() => setOpen(false)} title="Términos y datos personales" returnFocusRef={triggerRef}>
        <div className="space-y-3 pt-2 text-base text-ink-soft">
          <p>
            Para darte acceso, el club usa tu nombre, tu DNI y tu teléfono, y los datos de los socios de tu grupo familiar
            que se vinculen a tu cuenta.
          </p>
          <p>
            Los usamos para mostrarte tus cuotas, tu QR de ingreso y tus asistencias, y para que la Comisión pueda
            comunicarse con vos.
          </p>
          <p>Si algún dato está mal o querés que lo corrijan, pedíselo a la Comisión.</p>
        </div>
        <Button variant="ink" size="lg" fullWidth className="mt-6" onClick={() => setOpen(false)}>
          Entendido
        </Button>
      </Sheet>
    </>
  )
}
