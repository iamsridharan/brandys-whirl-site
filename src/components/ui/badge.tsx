import * as React from 'react'
import { cn } from '@/lib/utils'

export function Badge({ className, ...props }: React.ComponentPropsWithoutRef<'span'>) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-plum shadow-[0_8px_24px_-12px_rgb(255_46_147/0.4)]',
        className,
      )}
      {...props}
    />
  )
}
