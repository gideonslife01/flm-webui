// app/ui/_components/layout/RSidebarLayout.tsx

import { ReactNode } from 'react'
import { DoubleHeaderNav } from "@/app/ui/_components/navigation/DoubleHeaderNav";


interface Props {
  sidebar: React.ReactNode;
  children: React.ReactNode;
}

export function RSidebarLayout({ sidebar, children }: Props) {
  return (
    <>
    <DoubleHeaderNav />
      <div className="flex min-h-screen">
        {/* 좌측 컨텐츠 영역: 가변 너비 */}
        {/* Left content area: variable width */}
      <main className="flex-1 bg-white">
        {children}
        </main>

        {/* 우측 사이드바: 고정 너비 및 스크롤/스티키 처리 */}
        {/* Right sidebar: fixed width with scrolling/sticky behavior */}
        {/* border-r 대신 border-l을 사용하여 왼쪽 컨텐츠와 구분 */}
      <aside className="w-64 bg-gray-100 border-l border-gray-200 sticky top-0 h-screen overflow-y-auto p-6">
        {sidebar}
      </aside>
    </div>
    <footer className="bg-white py-10 border-t">
      <h1 className="text-2xl font-bold m-8">footer</h1>
    </footer>
    </>
  )
}
