import * as React from 'react'
import { cn } from '@/lib/utils'

export function Card({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className={cn(
        'rounded-3xl bg-white p-7 shadow-[0_18px_50px_-24px_rgb(61_12_47/0.25)]',
        className,
      )}
      {...props}
    />
  )
}
