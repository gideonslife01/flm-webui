'use client'
import React from 'react'

interface SpinnerUIProps {
  variant?: 'spinner' | 'dots' | 'pulse'
  size?: string
  color?: string
}

export function SpinnerUI({
  variant = 'spinner',
  size = 'w-8 h-8',
  color = 'text-blue-600',
}: SpinnerUIProps) {

  if (variant === 'dots') {
    return (
      <div
        role="status"
        aria-label="로딩 중/loading"
        className={`flex items-center justify-center gap-1 ${color}`}
      >
        <div className="h-2 w-2 rounded-full bg-current animate-bounce [animation-delay:-0.3s]" />
        <div className="h-2 w-2 rounded-full bg-current animate-bounce [animation-delay:-0.15s]" />
        <div className="h-2 w-2 rounded-full bg-current animate-bounce" />
        <span className="sr-only">로딩 중 / Loading ...</span>
      </div>
    )
  }

  if (variant === 'pulse') {
    return (
      <div
        role="status"
        aria-label="로딩 중/Loading"
        className={`relative flex items-center justify-center ${size} ${color}`}
      >
        {/* 바깥으로 퍼져나가는 파동 / Waves spreading outward */}
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />

        {/* 중심 코어 원 / Central Core Circle */}
        <span className="relative inline-flex h-1/2 w-1/2 rounded-full bg-current" />
        <span className="sr-only">로딩 중 / Loading ...</span>
      </div>
    )
  }

  // 기본 Spinner 스타일 / Default Spinner style
  return (
    <div role="status" aria-label="로딩 중" className={`relative ${size} ${color}`}>
      <div className="h-full w-full animate-spin rounded-full border-[3px] border-solid border-current border-t-transparent" />
      <span className="sr-only">로딩 중 / Loading...</span>
    </div>
  )
}
