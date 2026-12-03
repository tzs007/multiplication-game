export type Tier = 'bronz' | 'ezust' | 'arany' | 'legendas'

export const TIERS: readonly Tier[] = ['bronz', 'ezust', 'arany', 'legendas']

export const TIER_INFO: Record<Tier, { name: string; price: number }> = {
  bronz: { name: 'Bronz', price: 50 },
  ezust: { name: 'Ezüst', price: 150 },
  arany: { name: 'Arany', price: 400 },
  legendas: { name: 'Legendás', price: 1000 },
}

export function isTier(x: string): x is Tier {
  return (TIERS as readonly string[]).includes(x)
}

export function nextTier(t: Tier): Tier | null {
  return TIERS[TIERS.indexOf(t) + 1] ?? null
}

export type Reward = { id: string; tier: Tier; title: string; emoji: string }

/** The reward list — edit here to change what can be won. */
export const REWARDS: readonly Reward[] = [
  { id: 'bronz-csoki', tier: 'bronz', title: '1 tábla csoki', emoji: '🍫' },
  { id: 'bronz-gumicukor', tier: 'bronz', title: 'Gumicukor', emoji: '🍬' },
  { id: 'bronz-kepernyoido', tier: 'bronz', title: '+15 perc képernyőidő', emoji: '📱' },
  { id: 'bronz-200ft', tier: 'bronz', title: '200 Ft', emoji: '🪙' },
  { id: 'bronz-udito', tier: 'bronz', title: 'Kedvenc üdítő', emoji: '🥤' },

  { id: 'ezust-500ft', tier: 'ezust', title: '500 Ft', emoji: '💵' },
  { id: 'ezust-jatekido', tier: 'ezust', title: '+30 perc játékidő', emoji: '🎮' },
  { id: 'ezust-vacsora', tier: 'ezust', title: 'Te választod a vacsorát', emoji: '🍝' },
  { id: 'ezust-film', tier: 'ezust', title: 'Te választod az esti filmet', emoji: '🎬' },
  { id: 'ezust-lefekves', tier: 'ezust', title: 'Hétvégén 30 perccel később lefekvés', emoji: '🌙' },
  { id: 'ezust-hazimunka', tier: 'ezust', title: 'Egy házimunka alól felmentés', emoji: '🧹' },

  { id: 'arany-1000ft', tier: 'arany', title: '1000 Ft', emoji: '💰' },
  { id: 'arany-800vbuck', tier: 'arany', title: '800 V-Buck', emoji: '💎' },
  { id: 'arany-konyv', tier: 'arany', title: 'Új képregény vagy könyv', emoji: '📚' },
  { id: 'arany-pizzaest', tier: 'arany', title: 'Pizzaest', emoji: '🍕' },
  { id: 'arany-program', tier: 'arany', title: 'Közös program (gokart vagy bowling)', emoji: '🏎️' },

  { id: 'legendas-2000ft', tier: 'legendas', title: '2000 Ft', emoji: '🤑' },
  { id: 'legendas-2800vbuck', tier: 'legendas', title: '2800 V-Buck', emoji: '👑' },
  { id: 'legendas-lego', tier: 'legendas', title: 'Kis LEGO készlet', emoji: '🧱' },
]

export function getReward(id: string): Reward | undefined {
  return REWARDS.find((r) => r.id === id)
}
