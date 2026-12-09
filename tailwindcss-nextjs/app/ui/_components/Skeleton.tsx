//app/ui/_components/Skeleton.tsx

'use client'
import React from 'react'

export function Skeleton({
  className = '',
  variant = 'block'
}: {
  className?: string;
  variant?: 'block' | 'circle' | 'line'
} = { variant: 'block' }) {

  const variantClasses = {
    block: 'bg-gray-200',
    circle: 'bg-gray-200 rounded-full',
    line: 'bg-gray-200 h-4 rounded-full',
  }

  return (
    <div
      className={`animate-pulse ${variantClasses[variant]} ${className}`}
      role="progressbar"
      aria-busy="true"
    />
  )
}
