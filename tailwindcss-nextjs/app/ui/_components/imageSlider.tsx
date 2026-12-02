//app/ui/_components/imageSlider.tsx

'use client';

import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight
} from 'lucide-react';


type Slide = {
  src: string;
  alt: string;
};

export type ImageSliderProps = {
  slides: Slide[];
};

export const slides: Slide[] = [
  { src: 'https://picsum.photos/seed/slide1/1200/675', alt: '첫 번째 풍경/First Scene' },
  { src: 'https://picsum.photos/seed/slide2/1200/675', alt: '두 번째 풍경/Second Scene' },
  { src: 'https://picsum.photos/seed/slide3/1200/675', alt: '세 번째 풍경/Third Scene' },
  { src: 'https://picsum.photos/seed/slide4/1200/675', alt: '네 번째 풍경/Fourth Scene' },
  { src: 'https://picsum.photos/seed/slide5/1200/675', alt: '다섯 번째 풍경/Fifth Scene' },
  { src: 'https://picsum.photos/seed/slide6/1200/675', alt: '여섯 번째 풍경/Sixth Scene' },
];

export function ImageSlider({ slides }: ImageSliderProps) {
  const [current, setCurrent] = useState(0);

  if (slides.length === 0) return null;

  const goTo = (index: number) => {
    setCurrent((index + slides.length) % slides.length);
  };

  return (
    <>
  <section
        aria-label="이미지 슬라이드/Image slider"
        aria-roledescription="carousel"
        className="relative mx-auto w-full max-w-4xl"
      >
        {/** 이미지 보기 / Image View */}
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-gray-100">
        <img
          src={slides[current].src}
          alt={slides[current].alt}
          className="h-full w-full object-cover"
        />

        <button
          type="button"
          onClick={() => goTo(current - 1)}
          aria-label="이전 이미지/Previous image"
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-white hover:bg-black/70"
        >
          <ChevronLeft className="size-5" /> {/** 이전 / Previous */}
        </button>

        <button
          type="button"
          onClick={() => goTo(current + 1)}
          aria-label="다음 이미지/Next image"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-white hover:bg-black/70"
        >
          <ChevronRight className="size-5" /> {/** 다음 / Next */}
        </button>
      </div>

      <div className="mt-3 flex justify-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={`${slide.src}-${index}`}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`${index + 1}번째 이미지 보기/View image ${index + 1}`}
            aria-current={index === current}
            className={`size-2.5 rounded-full ${
              index === current ? 'bg-gray-900' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>

    </section>
    </>
  );
}