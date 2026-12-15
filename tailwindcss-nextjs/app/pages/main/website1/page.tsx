//app/pages/main/website1/page.tsx
import {
  Coffee,
  CookingPot,
  Hamburger,
  ShoppingBasket,
  Smartphone,
  Utensils,
  Gift,
  Megaphone,
  Sparkles,
  CalendarDays,
  TicketPercent,
} from 'lucide-react';

import { NavMenu } from '../../..//ui/_components/navigation/HorizontalNavMenu'
import { MediaCard } from '../../../ui/_components/cards/MediaCard';
import { CategoryCard } from '../../../ui/_components/cards/CategoryCard';
import { EventBannerCard } from '../../../ui/_components/cards/EventBannerCard';

export default function Website() {
  return (
    <>
    <header>
      {/** Menu Component */}
      <NavMenu />
    </header>

    <main className="min-h-screen bg-gray-50">

      {/** Media Card */}
      <h1 className="text-2xl font-bold m-8">최신 동영상 리스트 / List of Latest Videos</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 m-8">

        {/* 이미지 썸네일이 있는 경우 / If an image thumbnail is present */}
        <MediaCard
          title="Next.js로 만드는 인터랙티브 웹"
          description="Next.js의 강력한 기능들을 활용하여 멋진 웹사이트를 만드는 방법을 배워보세요."
          thumbnailUrl="https://picsum.photos/seed/picsum/200/300"
          tags={['Next.js', 'React', 'WebDev']}
        />

        {/* 실제 비디오 파일이 있는 경우 / If the actual video file exists */}
        <MediaCard
          title="자연의 소리 (ASMR)"
          description="편안하게 감상할 수 있는 숲속의 소리입니다."
          thumbnailUrl="https://picsum.photos/seed/picsum/200/300"
          videoUrl="https://download.samplelib.com/mp4/sample-5s.mp4"
          tags={['Nature', 'Relax']}
        />

        {/* 유투브 영상 / Youtube Video */}
        <MediaCard
          title="Nier Automata"
          description="Nier Automata Live 2-5"
          thumbnailUrl="https://picsum.photos/seed/picsum/200/300"
          // videoUrl="https://www.youtube.com/live/OrJToVfFcgU?si=SOnWvd_9L1iwdg9x"
          videoUrl="https://www.youtube.com/live/IyvKHKtlI80?si=2UHsvvoZGdxjEq0l"
          tags={['NierAutomata', '9S','2B']}
        />

      </div>

      {/** Category Card */}
      <div className="mt-4"/>
      <h1 className="text-2xl font-bold m-8">카테고리 카드 / Category Card</h1>

      {/** ENG */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-6xl m-8">
        <CategoryCard
          title="Korean food"
          description="Home-cooked meals"
          icon={CookingPot}
          href="/category/korean"
          count={184}
          accent="orange"
        />

        <CategoryCard
          title="Café, Dessert"
          description="Coffee, bread, and desserts"
          icon={Coffee}
          href="/category/cafe"
          count={96}
          accent="pink"
        />

        <CategoryCard
          title="C-store,Grocery store"
          description="일상용품과 간편식"
          icon={ShoppingBasket}
          href="/category/mart"
          count={72}
          accent="green"
        />

        <CategoryCard
          title="Computer"
          description="Desktop and monitor"
          icon={Utensils}
          href="/category/desktop"
          count={0} // count == 0 --> description
          accent="blue"
        />

        <CategoryCard
          title="Smart Phone"
          description="Android,IOS"
          icon={Smartphone}
          href="/category/smartphone"
          count={58}
          accent="yellow"
        />

        <CategoryCard
          title="Western food"
          description="Burger,Steak"
          icon={Hamburger}
          href="/category/westernfood"
          count={41}
          accent="slate"
        />
      </section>


      {/** Event banner card */}
      <div className="mt-4"/>
      <h1 className="text-2xl font-bold m-8">
        이벤트 배너 /  Event Banner Card
      </h1>
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 max-w-6xl m-8">
        <EventBannerCard
          title="신규 가입자를 위한 30% 할인"
          description="이번 달에 가입하면 프리미엄 플랜을 한 달간 30% 할인된 가격으로 이용할 수 있습니다."
          badge="LIMITED OFFER"
          icon={Gift}
          ctaText="혜택 받기"
          href="/signup"
          variant="violet"
        />

        <EventBannerCard
          title="온라인 라이브 세미나"
          description="업계 전문가와 함께 디지털 전환의 성공 전략을 알아보세요."
          badge="11월 28일 오후 2시"
          icon={CalendarDays}
          ctaText="참석 등록"
          href="/events"
          variant="blue"
        />

        <EventBannerCard
          title="여름 프로모션이 시작되었습니다"
          description="선별된 서비스와 콘텐츠를 특별한 가격으로 만나보세요."
          badge="SPECIAL EVENT"
          icon={TicketPercent}
          ctaText="프로모션 보기"
          href="/promotion"
          variant="orange"
        />

        <EventBannerCard
          title="새로운 기능을 먼저 만나보세요"
          description="얼리액세스에 참여하고 개선된 기능과 최신 업데이트를 경험하세요."
          badge="새 기능 출시"
          icon={Sparkles}
          ctaText="얼리액세스 신청"
          href="/early-access"
          variant="violet"
        />
      </section>

      <div className="mt-8"></div>
    </main>

    {/** Footer */}
    <footer>
      <h1 className="text-2xl font-bold m-8">footer </h1>
    </footer>
</>
  );
}
