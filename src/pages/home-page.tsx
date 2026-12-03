import { useGameStore } from '@/stores/game-store'

export function HomePage() {
  const score = useGameStore((s) => s.score)
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6">
      <h1 className="font-display text-3xl font-bold">Szorzómester</h1>
      <p>{score}</p>
    </main>
  )
}
