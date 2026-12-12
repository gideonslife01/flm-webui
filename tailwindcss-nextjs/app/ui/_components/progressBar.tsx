'use client'
import React from 'react'

interface ProgressBarProps {

  /** 진행률 / Progress (0 ~ 100) */
  progress?: number;

  /**
   * 프로그레스 바의 높이 (기본값은 h-4)
   * Height of the progress bar (default is h-4) */
  height?: string;

  /** 트랙(바탕)의 색상 (기본은 gray-100)
  Color of the track (background) (default is gray-100) */
  trackColor?: string;

  /** 현재 진행 중인 바의 색상 (기본은 blue-600)
  Color of the progress bar (default is blue-600) */
  fillColor?: string;

  /** 진행률 수치를 텍스트로 표시할지 여부
  Whether to display the progress percentage as text  */
  showPercentage?: boolean;
}

export function ProgressBar({
  progress = 0,
  height = 'h-4',
  trackColor = 'bg-gray-100',
  fillColor = 'bg-blue-600',
  showPercentage = true,
}: ProgressBarProps) {

  // 진행률이 100을 넘지 않도록 제한
  // Limit the progress percentage so that it does not exceed 100
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <div className="w-full">
      {/* 전체 트랙 컨테이너 / Overall track container */}
      <div
        className={`w-full ${height} rounded-full ${trackColor} overflow-hidden border border-gray-200`}
        role="progressbar"
        aria-valuenow={clampedProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {/* 진행되는 부분 / The part that is in progress */}
        <div
          className={`h-full ${fillColor} transition-all duration-500 ease-out`}
          style={{ width: `${clampedProgress}%` }}
        />
      </div>

      {/* 수치 표시 (옵션) / Numerical display (optional) */}
      {showPercentage && (
        <div className="flex justify-between mt-1">
          <span className="text-xs font-medium text-gray-500">Progress</span>
          <span className="text-xs font-bold text-gray-700">{clampedProgress}%</span>
        </div>
      )}
    </div>
  )
}
