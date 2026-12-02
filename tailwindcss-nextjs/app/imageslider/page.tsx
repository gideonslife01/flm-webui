import { ImageSlider } from '../ui/_components/imageSlider';
import { slides } from '../ui/_components/imageSlider';

export default function ImageSliderPage() {
  return (
    <>
     <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
       <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-6">
       <h1 className="text-xl font-bold">이미지 슬라이더 / Image Slider</h1>

        {/** ImageSlider */}
        <ImageSlider slides={slides}/>

        {/* 
        // 데이터를 직접 전달하는 방법 / How to pass data directly
        <ImageSlider
            slides={[
              { src: 'https://picsum.photos/seed/slide1/1200/675', alt: '첫 번째 풍경/First Scene' },
              { src: 'https://picsum.photos/seed/slide2/1200/675', alt: '두 번째 풍경/Second Scene' },
              { src: 'https://picsum.photos/seed/slide3/1200/675', alt: '세 번째 풍경/Third Scene' },
              { src: 'https://picsum.photos/seed/slide4/1200/675', alt: '네 번째 풍경/Fourth Scene' },
              { src: 'https://picsum.photos/seed/slide5/1200/675', alt: '다섯 번째 풍경/Fifth Scene' },
              { src: 'https://picsum.photos/seed/slide6/1200/675', alt: '여섯 번째 풍경/Sixth Scene' },
            ]}
        /> */}


       </div>
     </div>
    </>
  )
}