import { Button } from '@/components/ui/button'
import { useGameStore } from '@/stores/game-store'

export function HomePage() {
  const score = useGameStore((s) => s.score)
  const increment = useGameStore((s) => s.increment)
  const reset = useGameStore((s) => s.reset)

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-bold">Multiplication Game</h1>
      <p className="text-muted-foreground">Score: {score}</p>
      <div className="flex gap-2">
        <Button onClick={() => increment()}>+1</Button>
        <Button variant="outline" onClick={reset}>
          Reset
        </Button>
      </div>
    </main>
  )
}
