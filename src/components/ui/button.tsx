import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-transform duration-200 outline-none focus-visible:ring-4 focus-visible:ring-hotpink/40 active:scale-[0.98] cursor-pointer select-none',
  {
    variants: {
      variant: {
        whirl:
          'bg-gradient-to-br from-hotpink to-sunset text-white shadow-[0_14px_36px_-10px_rgb(255_46_147/0.55)] hover:-translate-y-0.5',
        ghost:
          'border-2 border-plum/25 text-plum bg-white/60 backdrop-blur-sm hover:border-hotpink hover:text-hotpink',
        plum: 'bg-plum text-white hover:bg-plum/90 hover:-translate-y-0.5',
        soft: 'bg-blush text-plum hover:bg-bubblegum/50',
      },
      size: {
        sm: 'h-10 px-5 text-sm',
        md: 'h-12 px-7 text-base',
        lg: 'h-14 px-9 text-lg',
      },
    },
    defaultVariants: { variant: 'whirl', size: 'md' },
  },
)

type ButtonProps = React.ComponentPropsWithoutRef<'a'> &
  VariantProps<typeof buttonVariants> & { asButton?: boolean }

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
