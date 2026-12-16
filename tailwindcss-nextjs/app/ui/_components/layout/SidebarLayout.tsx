// app/ui/_components/layout/SidebarLayout.tsx
import { ReactNode } from 'react'
import { DoubleHeaderNav } from "@/app/ui/_components/navigation/DoubleHeaderNav";


interface Props {
  sidebar: React.ReactNode;
  children: React.ReactNode;
}

export function SidebarLayout({ sidebar, children }: Props) {
  return (
    <>
    <DoubleHeaderNav />
      <div className="flex min-h-screen">

        {/* 좌측 사이드바: 고정 너비 및 스크롤/스티키 처리 */}
        {/* Left sidebar: fixed width with scrolling/sticky behavior */}
      <aside className="w-64 bg-gray-100 border-r border-gray-200 sticky top-0 h-screen overflow-y-auto p-6">
        {sidebar}
      </aside>

        {/* 우측 컨텐츠 영역: 가변 너비 */}
        {/* Right-side content area: variable width */}
      <main className="flex-1 bg-white">
        {children}
      </main>

    </div>
    <footer className="bg-white py-10 border-t">
      <h1 className="text-2xl font-bold m-8">footer</h1>
    </footer>
    </>
  )
}
