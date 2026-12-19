// app/ui/_components/layout/CenteredLayout.tsx

'use client'
import { ReactNode } from 'react'
import { DoubleHeaderNav } from '../navigation/DoubleHeaderNav'
import { DrawerMenu } from '@/app/ui/_components/navigation/Hamburger-Drawer'

/**
 * 블로그, 상세 페이지, 매뉴얼 등에 사용됩니다.
 * It is used for blogs, product detail pages, manuals, etc.
 */
export function CenteredLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* 상단은 기존처럼 고정 헤더 사용 */}
      {/*<DoubleHeaderNav />*/}
      <DrawerMenu />

      {/* 메인 컨테이너: 너비를 제한하고 가운데로 정렬 */}
      {/* Main container: limits width and centers the content */}
      { /** max-w-3xl : 768px */}
      <main className="min-h-screen bg-gray-50 py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="bg-white p-8 shadow-sm border border-gray-100 rounded-xl">
            {children}
          </div>
        </div>
      </main>

      <footer className="bg-white py-10 border-t mt-10">
        <h1 className="text-2xl font-bold m-8">footer</h1>
      </footer>
    </>
  )
}
