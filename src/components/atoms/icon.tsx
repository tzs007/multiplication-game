import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'

export type IconData = IconSvgElement

type IconProps = { icon: IconSvgElement; size?: number; strokeWidth?: number; className?: string }

export function Icon({ icon, size = 24, strokeWidth = 2.2, className }: IconProps) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} className={className} aria-hidden />
}
