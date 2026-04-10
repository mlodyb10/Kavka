'use client'

import Link from 'next/link'
import { useMagneticEffect } from '@/hooks/useMagneticEffect'
import { cn } from '@/lib/utils'

interface MagneticButtonProps {
  href?: string
  onClick?: () => void
  children: React.ReactNode
  className?: string
  variant?: 'primary' | 'secondary' | 'outline'
  strength?: number
}

export default function MagneticButton({
  href,
  onClick,
  children,
  className = '',
  variant = 'primary',
  strength = 0.3,
}: MagneticButtonProps) {
  const ref = useMagneticEffect<HTMLAnchorElement & HTMLButtonElement>(strength)

  const baseClasses = cn(
    'inline-flex items-center gap-3 px-7 py-4 font-grotesk font-medium text-base transition-colors duration-200 select-none',
    {
      'bg-kavka-black text-kavka-white hover:bg-kavka-orange': variant === 'primary',
      'bg-kavka-orange text-kavka-white hover:bg-kavka-brown': variant === 'secondary',
      'border-2 border-kavka-black text-kavka-black hover:bg-kavka-black hover:text-kavka-white': variant === 'outline',
    },
    className,
  )

  if (href) {
    return (
      <Link
        href={href}
        ref={ref as React.RefObject<HTMLAnchorElement>}
        className={baseClasses}
        data-magnetic
      >
        {children}
      </Link>
    )
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      className={baseClasses}
      data-magnetic
    >
      {children}
    </button>
  )
}
