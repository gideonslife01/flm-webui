// app/ui/_components/Avatar.tsx

import React from 'react';
import Image from 'next/image';

interface AvatarProps {
  src?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
}

// 사이즈별 Tailwind 클래스 및 실제 픽셀(sizes용) 정의
// Define Tailwind classes and actual pixel values ​​(for sizes)
const sizeMap = {
  sm: { class: 'w-8 h-8 text-xs', px: '32px' },
  md: { class: 'w-10 h-10 text-sm', px: '40px' },
  lg: { class: 'w-12 h-12 text-base', px: '48px' },
  xl: { class: 'w-14 h-14 text-lg', px: '56px' },
  '2xl': { class: 'w-16 h-16 text-xl', px: '64px' },
};

export function Avatar({
  src,
  name = '',
  size = 'md',
  className = '',
}: AvatarProps) {
  const { class: sizeClass, px } = sizeMap[size];

  // 이미지가 있는 경우 / If an image is present
  if (src) {
    return (
      // relative와 shrink-0 추가 (부모 기준 잡기 및 찌그러짐 방지)
      // Added 'relative' and 'shrink-0' (to establish a reference for the parent and prevent shrinking)
      <div
        className={`relative shrink-0 ${sizeClass} rounded-full overflow-hidden border border-gray-200 ${className}`}
      >
        <Image
          src={src}
          alt={name || 'Profile'}
          fill
          sizes={px}
          className="object-cover"
        />
      </div>
    );
  }

  // 이미지가 없을 경우 (이니셜 표시)
  // If no image is available (display initials)
  const initial = name.charAt(0).toUpperCase();

  return (
    <div
      className={`shrink-0 ${sizeClass} rounded-full bg-gray-100 flex items-center justify-center border border-gray-200 ${className}`}
    >
      <span className="text-gray-600 font-bold">{initial || '?'}</span>
    </div>
  );
}
