import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { ProgressDots } from '@/components/atoms/progress-dots'
import { AnswerGrid } from '@/components/molecules/answer-grid'
import { QuestionDisplay } from '@/components/molecules/question-display'
import { AppHeader } from '@/components/organisms/app-header'
import { RoundResultCard } from '@/components/organisms/round-result-card'
import { FocusLayout } from '@/components/templates/focus-layout'
import { ENCOURAGEMENTS, PRAISES, randomMessage } from '@/lib/messages'
import { FEEDBACK_MS, ROUND_LENGTH, useGameStore } from '@/stores/game-store'

export function GamePage() {
  const navigate = useNavigate()
  const status = useGameStore((s) => s.status)
  const question = useGameStore((s) => s.question)
  const selected = useGameStore((s) => s.selected)
  const results = useGameStore((s) => s.results)
  const pointsGained = useGameStore((s) => s.pointsGained)
  const startRound = useGameStore((s) => s.startRound)
  const answer = useGameStore((s) => s.answer)
  const next = useGameStore((s) => s.next)
  const reset = useGameStore((s) => s.reset)

  // Direct URL / refresh: start a round. Leaving the screen ends it.
  useEffect(() => {
    if (useGameStore.getState().status === 'idle') startRound()
    return () => reset()
  }, [startRound, reset])

  useEffect(() => {
    if (selected === null) return
    const t = window.setTimeout(() => next(), FEEDBACK_MS)
    return () => window.clearTimeout(t)
  }, [selected, next])

  useEffect(() => {
    if (status === 'finished') toast.dismiss('feedback')
  }, [status])

  const pick = (value: number) => {
    const r = answer(value)
    if (!r || !question) return
    if (r.correct) {
      toast.success(randomMessage(PRAISES), { id: 'feedback', description: `+${r.delta} pont`, duration: 1500 })
    } else {
      toast(randomMessage(ENCOURAGEMENTS), {
        id: 'feedback',
        description: `A helyes: ${question.a} × ${question.b} = ${r.answer}`,
        duration: 1800,
      })
    }
  }

  const correctCount = results.filter(Boolean).length

  return (
    <FocusLayout header={<AppHeader back />}>
      {status === 'finished' ? (
        <div className="flex flex-1 items-center px-4 py-6">
          <RoundResultCard
            correct={correctCount}
            total={ROUND_LENGTH}
            points={pointsGained}
            onAgain={() => startRound()}
            onShop={() => navigate('/bolt')}
          />
        </div>
      ) : (
        question && (
          <div className="flex flex-1 flex-col gap-4 px-4 pt-1 pb-5">
            <div className="flex items-center gap-3">
              <ProgressDots total={ROUND_LENGTH} results={results} />
              <span className="shrink-0 font-display text-lg font-semibold tabular-nums text-white/80">
                {Math.min(results.length + (selected === null ? 1 : 0), ROUND_LENGTH)}/{ROUND_LENGTH}
              </span>
            </div>
            <div className="flex flex-1 items-center">
              <QuestionDisplay a={question.a} b={question.b} />
            </div>
            <AnswerGrid
              key={`${results.length}-${question.a}x${question.b}`}
              options={question.options}
              selected={selected}
              answer={question.answer}
              onPick={pick}
            />
          </div>
        )
      )}
    </FocusLayout>
  )
}
