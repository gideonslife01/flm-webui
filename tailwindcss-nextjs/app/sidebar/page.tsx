// app/ui/_components/Sidebar/page.tsx

'use client'
import { useState } from 'react';
import { Sidebar } from '@/app/ui/_components/Sidebar';
import { CONTENT_MAP } from '@/app/ui/_constants/SidebarMenuData';

export default function Page() {
  const [currentContent, setCurrentContent] = useState('default');

  // Sidebar의 onSelect에 대입되는 콜백함수(뷰와 액션 처리)
  // Callback function assigned to the Sidebar's onSelect (handles views and actions)
  const handleSelection = (selection: string) => {
    const content = CONTENT_MAP[selection];
    if (!content) return;

    // action이 있으면 실행하고, view가 있으면 상태를 변경합니다.
    // If an action is present, execute it; if a view is present, update its state.
    if (content.action) {
      content.action();
    } else if (content.view) {
      setCurrentContent(selection);
    }
  };

  return (
    <div className="flex h-screen">

      { /* Sidebar */}
      <Sidebar onSelect={handleSelection} />

      <main className="flex-1 mx-auto max-w-6xl px-6 py-20">
        <section className="mb-12">
          <h1 className="text-2xl font-bold mb-4">Sidebar Menu</h1>
          <p className="text-gray-500 mt-2">사이드바 메뉴</p>
        </section>

        <div className="border-2 border-dashed border-gray-300 p-10 rounded-lg bg-white">
          <h2 className="text-lg font-semibold mb-4">현재 상태 / Current Status: {currentContent}</h2>

          {/* 선택된 데이터에 맞는 View를 출력합니다. */}
          {/* Renders the view corresponding to the selected data. */}
          {CONTENT_MAP[currentContent]?.view || CONTENT_MAP['default'].view}
        </div>
      </main>
    </div>
  );
}
