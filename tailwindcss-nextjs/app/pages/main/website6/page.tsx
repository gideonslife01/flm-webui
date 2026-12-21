// app/pages/main/website6/page.tsx
import { MosaicLayout } from '@/app/ui/_components/layout/MosaicLayout'

const items = [
  {
    title: "Main Feature",
    description: "Big highlight section",
    color: "bg-violet-500",
    span: "md:col-span-2 lg:col-span-2 row-span-2",
    src: 'https://picsum.photos/seed/slide1/1200/675',
    alt: '첫 번째 풍경/First Scene',
  },
  {
    title: "Feature 2",
    description: "Medium highlight",
    color: "bg-blue-500",
    span: "md:col-span-2 lg:col-span-2 row-span-1",
    src: 'https://picsum.photos/seed/slide2/1200/675',
    alt: '두 번째 풍경/Second Scene',
  },
  {
    title: "Small 1",
    description: "Category",
    color: "bg-orange-500",
    span: "md:col-span-1 lg:col-span-1",
    src: 'https://picsum.photos/seed/slide3/1200/675',
    alt: '세 번째 풍경/Third Scene',
  },
  {
    title: "Small 2",
    description: "Category",
    color: "bg-green-500",
    span: "md:col-span-1 lg:col-span-1",
    src: 'https://picsum.photos/seed/slide4/1200/675',
    alt: '네 번째 풍경/Fourth Scene',
  },
  {
    title: "Small 3",
    description: "Category",
    color: "bg-pink-500",
    span: "md:col-span-1 lg:col-span-1",
    src: 'https://picsum.photos/seed/slide5/1200/675',
    alt: '다섯 번째 풍경/Fifth Scene',
  },
  {
    title: "Small 4",
    description: "Category",
    color: "bg-yellow-500",
    span: "md:col-span-1 lg:col-span-1",
    src: 'https://picsum.photos/seed/slide6/1200/675',
    alt: '여섯 번째 풍경/Sixth Scene',
  },
]

// 모자이크 카드(컴포넌트로 따로 분리 하지 않았음)
// Mosaic card (not separated into a distinct component)
const MosaicCard = ({ item, isLarge }: { item: typeof items[0], isLarge?: boolean }) => (
  <div
    className={`${item.span} relative overflow-hidden border border-white/20 ${item.color} group`}
  >
    {/* 배경 이미지 레이어: 어떤 비율이든 칸을 채우도록 object-cover 처리 */}
    {/* Background image layer: 'object-cover' applied to fill the space regardless of aspect ratio */}
    <img
      src={item.src}
      alt={item.alt}
      className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
    />

    {/* 오버레이: 이미지와 텍스트의 대비를 높임 */}
    {/* Overlay: Increases the contrast between the image and the text */}
    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all" />

    {/* 컨텐츠 레이어 */}
    {/* Content Layer */}
    <div className="relative z-10 h-full p-6 flex flex-col justify-center items-center text-center">
      <h2 className={`${isLarge ? 'text-2xl' : 'text-lg'} font-bold text-white`}>{item.title}</h2>
      <p className="text-sm mt-1 text-white/90">{item.description}</p>
    </div>
  </div>
)

export default function MosaicPage() {

  return (
    <MosaicLayout>
      {/* 첫 번째 큰 칸 / The first large section */}
      <MosaicCard item={items[0]} isLarge />

      {/* 두 번째 큰 칸 / The second large compartment */}
      <MosaicCard item={items[1]} isLarge={true} />

      {/* 작은 칸들 Small compartments */}
      <MosaicCard item={items[2]} />
      <MosaicCard item={items[3]} />
      <MosaicCard item={items[4]} />
      <MosaicCard item={items[5]} />

      { /* map함수로 출력 / Output using the map function */}
      {/* {items.slice(2).map((item, idx) => (
        <MosaicCard key={idx} item={item} />
      ))} */}

      {/* 그리드 완성을 위한 빈 공간 / Empty space for completing the grid */}
      <div className="hidden lg:block lg:col-span-1"></div>
    </MosaicLayout>
  )
}
