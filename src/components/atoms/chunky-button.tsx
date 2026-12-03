import type { ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import { cn } from '@/lib/utils'

const chunkyButtonVariants = cva(
  [
    'relative inline-flex select-none items-center justify-center gap-2 font-display font-semibold',
    'border-[3px] border-ink shadow-[0_5px_0_var(--ink)] transition-[transform,box-shadow] duration-75',
    'active:translate-y-[5px] active:shadow-[0_0_0_var(--ink)]',
    'focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-lemon',
    'disabled:cursor-not-allowed disabled:opacity-60 disabled:active:translate-y-0 disabled:active:shadow-[0_5px_0_var(--ink)]',
    '[&_svg]:shrink-0',
  ],
  {
    variants: {
      color: {
        grape: 'bg-grape text-white',
        lemon: 'bg-lemon text-ink',
        mint: 'bg-mint text-ink',
        coral: 'bg-coral text-white',
        sky: 'bg-sky text-ink',
        white: 'bg-paper text-ink',
      },
      size: {
        md: 'min-h-12 rounded-2xl px-4 text-lg',
        lg: 'min-h-14 rounded-2xl px-5 text-xl',
        xl: 'min-h-16 rounded-3xl px-6 text-2xl',
      },
    },
    defaultVariants: { color: 'grape', size: 'md' },
  },
)

type ChunkyButtonProps = Omit<ComponentProps<'button'>, 'color'> &
  VariantProps<typeof chunkyButtonVariants> & { asChild?: boolean }

export function ChunkyButton({ className, color, size, asChild = false, ...props }: ChunkyButtonProps) {
  const Comp = asChild ? Slot.Root : 'button'
  return <Comp className={cn(chunkyButtonVariants({ color, size }), className)} {...props} />
}
