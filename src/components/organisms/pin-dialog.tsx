import { useState } from 'react'
import { ChunkyButton } from '@/components/atoms/chunky-button'
import { PinPad } from '@/components/molecules/pin-pad'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'

type PinDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode: 'set' | 'verify'
  /** Returns false when the PIN is rejected. */
  onSubmit: (pin: string) => boolean
}

export function PinDialog({ open, onOpenChange, mode, onSubmit }: PinDialogProps) {
  const [first, setFirst] = useState<string | null>(null)
  const [error, setError] = useState<string>()

  const change = (o: boolean) => {
    if (!o) {
      setFirst(null)
      setError(undefined)
    }
    onOpenChange(o)
  }

  const complete = (pin: string) => {
    if (mode === 'set' && first === null) {
      setFirst(pin)
      setError(undefined)
      return
    }
    if (mode === 'set' && first !== pin) {
      setFirst(null)
      setError('A két PIN nem egyezik. Kezdjük újra!')
      return
    }
    if (!onSubmit(pin)) {
      setError('Nem ez a PIN. Próbáld újra!')
      return
    }
    change(false)
  }

  const title =
    mode === 'verify' ? 'Szülői PIN' : first === null ? 'Új szülői PIN (4 számjegy)' : 'Írd be még egyszer'

  return (
    <Dialog open={open} onOpenChange={change}>
      <DialogContent showCloseButton={false} className="sticker max-w-[calc(100%-2rem)] gap-2 p-5 sm:max-w-sm">
        <DialogTitle className="font-display text-2xl font-bold">Beváltás</DialogTitle>
        <DialogDescription className="text-base text-ink/70">
          {mode === 'set'
            ? 'Első beváltás: a szülő állít be egy PIN-t, ezzel lehet majd beváltani a nyereményeket.'
            : 'A szülő beírja a PIN-t, és a nyeremény beváltottnak számít.'}
        </DialogDescription>
        <PinPad key={`${mode}-${first ?? ''}`} title={title} error={error} onComplete={complete} />
        <ChunkyButton color="white" className="mt-2" onClick={() => change(false)}>
          Mégse
        </ChunkyButton>
      </DialogContent>
    </Dialog>
  )
}
