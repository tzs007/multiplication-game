import { MultiplicationGrid } from '@/components/organisms/multiplication-grid'

export function TablePage() {
  return (
    <div className="flex flex-col gap-3 px-4 pt-1 pb-4">
      <h1 className="font-display text-3xl font-bold text-white">Szorzótábla</h1>
      <MultiplicationGrid />
    </div>
  )
}
