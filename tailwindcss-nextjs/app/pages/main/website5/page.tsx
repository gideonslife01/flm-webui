// app/pages/main/detail/page.tsx

import { CenteredLayout } from '@/app/ui/_components/layout/CenteredLayout'
import { BlogSection } from '@/app/ui/_components/sections/BlogSection'
import { ServiceSection } from '@/app/ui/_components/sections/ServiceSection'

export default function DetailPage() {
  return (
    <CenteredLayout>
      <h1 className="text-3xl font-bold mb-4">Centered Layout</h1>
      <p className="text-gray-700 leading-relaxed">
        중앙 정렬 레이아웃을 사용하는 페이지입니다.
        읽기 위주 컨텐츠를 사용하면 좋습니다.<br />
        This page uses a centered layout. It is well-suited for content focused on reading.
      </p>

      <BlogSection />
      <ServiceSection />
    </CenteredLayout>
  )
}
