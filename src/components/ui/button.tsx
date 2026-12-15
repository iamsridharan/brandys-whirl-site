import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Every label is bold so the lg size counts as WCAG "large text"; the whirl gradient runs
// rose-pink -> ember so white text stays readable across the pill (was 2.6:1 at the orange end).
const buttonVariants = cva(
  'relative isolate inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-bold tracking-[0.01em] transition-[translate,box-shadow,background-color,color,border-color] duration-300 ease-out outline-none focus-visible:ring-4 focus-visible:ring-rose/40 active:translate-y-px cursor-pointer select-none',
  {
    variants: {
      variant: {
        whirl:
          'bg-[linear-gradient(120deg,#e0087a_0%,#e3245e_45%,#d9481a_100%)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_14px_34px_-12px_rgb(214_0_111/0.6)] hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_20px_40px_-12px_rgb(214_0_111/0.7)] before:absolute before:inset-0 before:-z-10 before:-translate-x-full before:bg-[linear-gradient(100deg,transparent_20%,rgb(255_255_255/0.28)_50%,transparent_80%)] before:transition-transform before:duration-700 hover:before:translate-x-full',
        ghost:
          'border-2 border-plum/20 bg-white/70 text-plum backdrop-blur-sm hover:border-rose hover:text-rose',
        light:
          'bg-white text-rose shadow-[0_16px_44px_-14px_rgb(61_12_47/0.55)] hover:-translate-y-0.5 hover:bg-blush',
        plum: 'bg-plum text-white hover:-translate-y-0.5 hover:bg-plum/90',
        soft: 'bg-blush text-plum hover:bg-bubblegum/50',
      },
      size: {
        sm: 'h-10 px-5 text-sm',
        md: 'h-12 px-7 text-base',
        lg: 'h-14 px-9 text-[1.1875rem]',
      },
    },
    defaultVariants: { variant: 'whirl', size: 'md' },
  },
)

type ButtonProps = React.ComponentPropsWithoutRef<'a'> & VariantProps<typeof buttonVariants>

export function ButtonLink({ className, variant, size, ...props }: ButtonProps) {
  return <a className={cn(buttonVariants({ variant, size }), className)} {...props} />
}

export function Button({
  className,
  variant,
  size,
  ...props
}: React.ComponentPropsWithoutRef<'button'> & VariantProps<typeof buttonVariants>) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
}
