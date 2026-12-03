import { pickOne, type Rng } from '@/lib/random'

export const PRAISES: readonly string[] = [
  'Szuper vagy! 🚀',
  'Telitalálat! 🎯',
  'Ez az! 🔥',
  'Profi szint! 😎',
  'Villámgyors agy! ⚡',
  'Hibátlan! ✨',
  'Na, ez igen! 💪',
  'Bajnok vagy! 🏆',
  'Pontos, mint egy óra! ⏱️',
  'Zseniális! 🧠',
  'Így kell ezt! 🙌',
  'Kőkemény! 🪨',
  'Gépezet vagy! 🤖',
  'Bomba! 💥',
  'Mesteri! 👑',
]

export const ENCOURAGEMENTS: readonly string[] = [
  'Semmi gond, legközelebb meglesz! 💪',
  'Majdnem! Jön a következő! 🙂',
  'Ebből tanulunk, hajrá! 🚀',
  'Nyugi, jól haladsz! 🌱',
  'A bajnokok is tévednek néha! 🏆',
  'Ezt most megjegyezzük! 🧠',
  'Ne add fel, ügyes vagy! ⭐',
  'Következő körben már tudod! 🔁',
  'Gyakorlás teszi a mestert! 🛠️',
  'Csak így tovább, mindjárt megy! 👊',
  'Egy hiba semmi! 😉',
  'Fel a fejjel, jön a következő! 🎈',
  'Ez is a tanulás része! 📚',
  'Bízom benned! 💜',
  'Kicsi botlás, nagy ugrás jön! 🦘',
]

export function randomMessage(list: readonly string[], rng: Rng = Math.random): string {
  return pickOne(list, rng)
}
