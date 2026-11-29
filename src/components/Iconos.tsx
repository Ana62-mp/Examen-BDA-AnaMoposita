interface Props {
  size?: number
}

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export const IconCaja = ({ size = 24 }: Props) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
    <path d="m3 8 9 5 9-5M12 13v8" />
  </svg>
)

export const IconEditar = ({ size = 16 }: Props) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
  </svg>
)

export const IconEliminar = ({ size = 16 }: Props) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5" />
  </svg>
)

export const IconFiltro = ({ size = 16 }: Props) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M3 4h18l-7 8v6l-4 2v-8L3 4Z" />
  </svg>
)

export const IconOrden = ({ size = 16 }: Props) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4" />
  </svg>
)

export const IconCerrar = ({ size = 14 }: Props) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export const IconGuardar = ({ size = 18 }: Props) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M5 3h11l4 4v14H5V3Z" />
    <path d="M8 3v6h8V3M8 21v-7h8v7" />
  </svg>
)
