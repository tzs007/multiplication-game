import { motion } from 'motion/react'
import type { Tier } from '@/lib/rewards'

const TIER_COLORS: Record<Tier, { body: string; dark: string; band: string }> = {
  bronz: { body: '#d9894a', dark: '#9c5524', band: '#f2c28f' },
  ezust: { body: '#b8c4d6', dark: '#7385a3', band: '#eef2f8' },
  arany: { body: '#ffc61a', dark: '#c98a00', band: '#fff2a8' },
  legendas: { body: '#c04dff', dark: '#7a1fc2', band: '#ffe14d' },
}

type ChestArtProps = { tier: Tier; size?: number; open?: boolean; className?: string }

/** Treasure chest drawing; `open` animates the lid up. */
export function ChestArt({ tier, size = 96, open = false, className }: ChestArtProps) {
  const c = TIER_COLORS[tier]
  return (
    <svg viewBox="0 0 120 110" width={size} height={size} className={className} aria-hidden style={{ overflow: 'visible' }}>
      {/* body */}
      <rect x="10" y="50" width="100" height="54" rx="10" fill={c.body} stroke="var(--ink)" strokeWidth="5" />
      <rect x="10" y="50" width="100" height="14" fill={c.dark} stroke="var(--ink)" strokeWidth="5" />
      <rect x="50" y="50" width="20" height="54" fill={c.band} stroke="var(--ink)" strokeWidth="5" />
      <rect x="52" y="66" width="16" height="16" rx="4" fill="var(--ink)" />
      {tier === 'legendas' && (
        <g fill="#ffe14d" stroke="var(--ink)" strokeWidth="2">
          <circle cx="28" cy="84" r="5" />
          <circle cx="92" cy="84" r="5" />
        </g>
      )}
      {/* lid */}
      <motion.g
        style={{ originX: '10px', originY: '50px', transformBox: 'view-box' }}
        initial={false}
        animate={open ? { rotate: -28, y: -14, x: -6 } : { rotate: 0, y: 0, x: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 12 }}
      >
        <path d="M10 50 V36 Q10 14 60 14 Q110 14 110 36 V50 Z" fill={c.body} stroke="var(--ink)" strokeWidth="5" strokeLinejoin="round" />
        <path d="M50 15 H70 V50 H50 Z" fill={c.band} stroke="var(--ink)" strokeWidth="5" strokeLinejoin="round" />
      </motion.g>
    </svg>
  )
}
