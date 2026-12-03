import { useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { motion, useReducedMotion } from 'motion/react'
import { ChestArt } from '@/components/atoms/chest-art'
import { ChunkyButton } from '@/components/atoms/chunky-button'
import { getReward, TIER_INFO, type Tier } from '@/lib/rewards'
import type { WonReward } from '@/stores/rewards-store'

type ChestOpenerProps = { tier: Tier; onOpen: () => WonReward | null; onDone: () => void }

const CONFETTI = ['#ffe14d', '#3ddc97', '#ff6b6b', '#4cc9f0', '#c04dff', '#ffffff']

export function ChestOpener({ tier, onOpen, onDone }: ChestOpenerProps) {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<'idle' | 'opening' | 'revealed'>('idle')
  const [won, setWon] = useState<WonReward | null>(null)
  const opened = useRef(false)
  const reward = won ? getReward(won.rewardId) : undefined

  const open = () => {
    if (opened.current) return
    opened.current = true
    const result = onOpen()
    if (!result) return
    setWon(result)
    setPhase('opening')
    window.setTimeout(() => {
      void confetti({ particleCount: 140, spread: 90, startVelocity: 45, origin: { y: 0.45 }, colors: CONFETTI, disableForReducedMotion: true })
      setPhase('revealed')
    }, reduce ? 0 : 550)
  }

  return (
    <div className="relative flex flex-1 flex-col items-center justify-center gap-6 px-4 pb-6">
      {/* light rays */}
      {phase !== 'idle' && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 size-[560px] -translate-x-1/2 -translate-y-[60%] rounded-full"
          style={{
            background:
              'repeating-conic-gradient(from 0deg, rgb(255 225 77 / .35) 0deg 10deg, transparent 10deg 24deg)',
            maskImage: 'radial-gradient(circle, black 15%, transparent 65%)',
          }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1, rotate: reduce ? 0 : 360 }}
          transition={{
            opacity: { duration: 0.4 },
            scale: { duration: 0.4 },
            rotate: { duration: 14, repeat: Infinity, ease: 'linear' },
          }}
        />
      )}

      {phase !== 'revealed' && (
        <>
          <motion.button
            type="button"
            onClick={open}
            aria-label={`${TIER_INFO[tier].name} láda kinyitása`}
            className="relative rounded-3xl p-2 focus-visible:outline-4 focus-visible:outline-lemon"
            animate={
              phase === 'idle' && !reduce
                ? { rotate: [0, -5, 5, -4, 4, -2, 0], y: [0, -6, 0] }
                : { rotate: 0, y: 0, scale: phase === 'opening' ? 1.12 : 1 }
            }
            transition={
              phase === 'idle' ? { duration: 0.7, repeat: Infinity, repeatDelay: 0.9 } : { type: 'spring', stiffness: 300 }
            }
          >
            <ChestArt tier={tier} size={210} open={phase === 'opening'} />
          </motion.button>
          <p className="relative font-display text-2xl font-semibold text-white">
            {phase === 'idle' ? 'Koppints a ládára!' : 'Nyílik…'}
          </p>
        </>
      )}

      {phase === 'revealed' && reward && won && (
        <motion.section
          className="sticker relative flex w-full flex-col items-center gap-3 px-5 py-7 text-center"
          initial={reduce ? false : { y: 120, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 16 }}
        >
          {won.lucky && (
            <span className="absolute -top-4 rounded-full border-[3px] border-ink bg-mint px-4 py-1 font-display text-lg font-bold shadow-[0_3px_0_var(--ink)]">
              Szerencse! Egy szinttel jobb!
            </span>
          )}
          <span className="text-7xl" aria-hidden>
            {reward.emoji}
          </span>
          <p className="text-sm font-extrabold text-ink/60">{TIER_INFO[reward.tier].name} nyeremény</p>
          <h2 className="font-display text-3xl leading-tight font-bold">{reward.title}</h2>
          <p className="text-ink/70">Megtalálod a Nyereményeim között. Szólj a szülőnek a beváltáshoz!</p>
          <ChunkyButton size="xl" color="lemon" className="mt-2 w-full" onClick={onDone}>
            Szuper!
          </ChunkyButton>
        </motion.section>
      )}
    </div>
  )
}
