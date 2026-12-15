// app/pages/main/website2/page.tsx

import { MainLayout } from '@/app/ui/_components/layout/MainLayout'
import { MediaSection } from '@/app/ui/_components/sections/MediaSection'
import { CategorySection } from '@/app/ui/_components/sections/CategorySection'
import { EventSection } from '@/app/ui/_components/sections/EventSection'

export default function Website() {
  return (
    <MainLayout>
      <MediaSection />
      <CategorySection />
      <EventSection />
    </MainLayout>
  )
}
