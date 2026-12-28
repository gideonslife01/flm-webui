//app/menubar/page.tsx

"use client";

import { useState } from 'react';
import { MenuBar } from '@/app/ui/_components/Menubar'; // 메뉴 컴포넌트 / Menu Component
import { CONTENT_MAP } from '@/app/ui/_constants/MenubarMenu'; // 메뉴데이터 / Menu Data

export default function Page() {

  // 어떤 뷰를 보여줄지 결정 / Decide which view to display
  const [currentContent, setCurrentContent] = useState('default');

  // 선택된 항목이 '액션'인지 '뷰'인지 판단하여 처리
  // Determine whether the selected item is an 'action' or a 'view' and process it accordingly
  const handleSelection = (selection: string) => {
    const content = CONTENT_MAP[selection];

    if (!content) return;

    // 액션이 존재하는 경우 (예: About 클릭 시)
    // If an action exists (e.g., when 'About' is clicked)
    if (content.action) {
      content.action(); // 함수 실행 / Function execution
    }
    // 뷰가 존재하는 경우 (예: New File 클릭 시)
    // When a view exists (e.g., when 'New File' is clicked)
    else if (content.view) {
      setCurrentContent(selection);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">

      { /* 페이지 상단 / Top of the page */}
      <MenuBar onSelect={handleSelection} />
      <main className="mx-auto max-w-6xl px-6 py-20">
        <section className="mb-12">
          <h1 className="text-2xl font-bold mb-4 text-amber-600">메뉴바 / Menu Bar</h1>
          <p className="text-gray-500 mt-2">메뉴바 / Menubar</p>
        </section>

        { /* 페이지 중간 / Middle of the page */}
        <MenuBar onSelect={handleSelection} />
        <div className="border-2 border-dashed border-gray-300 p-10 rounded-lg bg-white">
          <h2 className="text-lg font-semibold mb-4">현재 상태/Current Status: {currentContent}</h2>
          {CONTENT_MAP[currentContent]?.view || CONTENT_MAP['default'].view}
        </div>
      </main>
    </div>
  );
}
