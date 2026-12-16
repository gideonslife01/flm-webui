// app/pages/main/website3/page.tsx

import { SidebarLayout } from '@/app/ui/_components/layout/SidebarLayout'
import { SidebarMenu } from '@/app/ui/_components/navigation/SidebarMenu'
import { MediaSection } from '@/app/ui/_components/sections/MediaSection'
import { EventSection } from '@/app/ui/_components/sections/EventSection'

export default function DashboardPage() {
  return (
    <SidebarLayout
      sidebar={<SidebarMenu />} // 좌측에 고정될 메뉴 / Menu to be fixed on the left side
    >
      {/* 우측에 표시될 컨텐츠들 / Content to be displayed on the right side */}
      <MediaSection />
      <EventSection />
    </SidebarLayout>
  )
}
