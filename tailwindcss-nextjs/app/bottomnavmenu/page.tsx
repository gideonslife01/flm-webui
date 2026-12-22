import { BottomNavMenu } from '@/app/ui/_components/navigation/BottomNavMenu'

export default function UIPage() {
  return (
    <>
      <BottomNavMenu />
      <main className="mx-auto max-w-6xl px-6 py-20">
        <h1 className="text-4xl font-bold">Bottom Navigation Menu / 하단 네비게이션 메뉴</h1>
        <p className="text-gray-500 mt-2">페이지 하단에 메뉴가 배치됩니다.</p>
        <p className="text-gray-500 mt-2">The menu is placed at the bottom of the page.</p>
      </main>
    </>
  )
}
