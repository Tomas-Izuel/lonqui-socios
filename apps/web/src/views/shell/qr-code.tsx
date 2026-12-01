import { create } from 'qrcode'
import { useMemo } from 'react'
import { cn } from '@/lib/cn'

const QUIET_ZONE = 4

interface QrCodeProps {
  value: string
  className?: string
}

/**
 * QR como SVG propio. Siempre módulos de tinta (18:1) sobre blanco puro con zona de
 * silencio de 4 módulos, aunque la capa de abajo sea de color: es lo que
 * mejor se lee con sol. Sin innerHTML: se dibuja desde la matriz de módulos.
 */
export function QrCode({ value, className }: QrCodeProps) {
  const { size, path } = useMemo(() => {
    const { modules } = create(value, { errorCorrectionLevel: 'M' })
    let d = ''
    for (let row = 0; row < modules.size; row++) {
      for (let col = 0; col < modules.size; col++) {
        if (modules.get(row, col)) d += `M${col} ${row}h1v1h-1z`
      }
    }
    return { size: modules.size, path: d }
  }, [value])

  const total = size + QUIET_ZONE * 2
  return (
    <svg
      viewBox={`${-QUIET_ZONE} ${-QUIET_ZONE} ${total} ${total}`}
      role="img"
      aria-label="Código QR de ingreso"
      shapeRendering="crispEdges"
      className={cn('block aspect-square h-auto bg-white', className)}
    >
      <rect x={-QUIET_ZONE} y={-QUIET_ZONE} width={total} height={total} className="fill-white" />
      <path d={path} className="fill-ink" />
    </svg>
  )
}
