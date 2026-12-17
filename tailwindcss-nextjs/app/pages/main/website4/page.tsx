// app/pages/main/website4/page.tsx

import { RSidebarLayout } from '@/app/ui/_components/layout/RSidebarLayout'
import { SidebarMenu } from '@/app/ui/_components/navigation/SidebarMenu'
import { BlogSection } from '@/app/ui/_components/sections/BlogSection'
import { ServiceSection } from '@/app/ui/_components/sections/ServiceSection'

export default function Website() {
  return (
    <RSidebarLayout
      sidebar={<SidebarMenu />} // 우측에 고정될 메뉴 / Menu to be fixed on the right side
    >
      {/* 좌측에 표시될 컨텐츠들 / Content to be displayed on the left side */}
      <BlogSection />
      <ServiceSection />
    </RSidebarLayout>
  )
}
