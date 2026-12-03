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
  { id: 'bronz-csoki', tier: 'bronz', title: '1db Snickers', emoji: '🍫' },
  { id: 'bronz-gumicukor', tier: 'bronz', title: '1cs. Gumicukor', emoji: '🍬' },
  { id: 'bronz-sajtburi', tier: 'bronz', title: '1 sajtburger', emoji: '🍔' },
  { id: 'bronz-200ft', tier: 'bronz', title: '200 Ft', emoji: '🪙' },
  { id: 'bronz-udito', tier: 'bronz', title: 'Kis üccsi', emoji: '🥤' },

  { id: 'ezust-500ft', tier: 'ezust', title: '500 Ft', emoji: '💵' },
  { id: 'ezust-kepernyoido', tier: 'ezust', title: '+15 perc képernyőidő', emoji: '📱' },
  { id: 'ezust-meki', tier: 'ezust', title: 'McCrispy menü', emoji: '🍔' },
  { id: 'ezust-csoki', tier: 'ezust', title: 'Tábla csoki', emoji: '🍫' },
  { id: 'ezust-kis-lego', tier: 'ezust', title: 'Kis LEGO készlet', emoji: '🧱' },

  { id: 'arany-1000ft', tier: 'arany', title: '1000 Ft', emoji: '💰' },
  { id: 'arany-800vbuck', tier: 'arany', title: '800 V-Buck', emoji: '💎' },
  { id: 'arany-nagy-lego', tier: 'arany', title: 'Nagy LEGO készlet', emoji: '🧱' },
  { id: 'arany-barber', tier: 'arany', title: 'Barber', emoji: '✂️' },
  { id: 'arany-popeyes', tier: 'arany', title: 'Popeyes kajálás', emoji: '🏎️' },

  { id: 'legendas-2000ft', tier: 'legendas', title: '2000 Ft', emoji: '🤑' },
  { id: 'legendas-2800vbuck', tier: 'legendas', title: '2800 V-Buck', emoji: '👑' },
  { id: 'legendas-lustulas', tier: 'legendas', title: 'Anya igazol egy napot', emoji: '🛌' },
]

export function getReward(id: string): Reward | undefined {
  return REWARDS.find((r) => r.id === id)
}
