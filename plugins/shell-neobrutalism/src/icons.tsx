import type { SVGProps } from "react"

type IconProps = SVGProps<SVGSVGElement>

const baseProps: IconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.6,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
  "aria-hidden": true,
}

export function BrutalArrowLeft(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M19 12H5" />
      <path d="M11 6L5 12L11 18" />
    </svg>
  )
}

export function BrutalRefresh(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M20 11A8 8 0 0 0 6.3 6.3L4 8.5" />
      <path d="M4 4V8.5H8.5" />
      <path d="M4 13A8 8 0 0 0 17.7 17.7L20 15.5" />
      <path d="M20 20V15.5H15.5" />
    </svg>
  )
}

export function BrutalGrid(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="3.5" y="3.5" width="7" height="7" />
      <rect x="13.5" y="3.5" width="7" height="7" />
      <rect x="3.5" y="13.5" width="7" height="7" />
      <rect x="13.5" y="13.5" width="7" height="7" />
    </svg>
  )
}

export function BrutalSun(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="7.5" y="7.5" width="9" height="9" />
      <path d="M12 2V4.5M12 19.5V22M2 12H4.5M19.5 12H22M4.9 4.9L6.7 6.7M17.3 17.3L19.1 19.1M19.1 4.9L17.3 6.7M6.7 17.3L4.9 19.1" />
    </svg>
  )
}

export function BrutalMoon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5A7.5 7.5 0 1 0 19.5 14.5Z" />
    </svg>
  )
}

export function BrutalSettings(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="4" y="4" width="16" height="16" />
      <rect x="9" y="9" width="6" height="6" fill="currentColor" />
    </svg>
  )
}

export function BrutalExit(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M10 4H4V20H10" />
      <path d="M9 12H20" />
      <path d="M15 7L20 12L15 17" />
    </svg>
  )
}

export function BrutalClose(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M5 5L19 19" />
      <path d="M19 5L5 19" />
    </svg>
  )
}

export function BrutalSliders(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M4 6H20M4 12H20M4 18H20" />
      <rect x="7" y="4" width="4" height="4" fill="currentColor" />
      <rect x="13" y="10" width="4" height="4" fill="currentColor" />
      <rect x="8" y="16" width="4" height="4" fill="currentColor" />
    </svg>
  )
}
