// app/ui/_components/Tabs.tsx

'use client'
import React, { useState } from 'react';

// 탭 타입 정의 / Tab Type Definition
interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabSectionProps {
  tabs: TabItem[];
  defaultTabId?: string;
}

export function TabSection({ tabs, defaultTabId }: TabSectionProps) {

  // 기본값으로 첫 번째 탭을 선택 / Select the first tab by default
  const [activeTabId, setActiveTabId] = useState(defaultTabId || tabs[0].id);

  // 현재 활성화된 탭의 데이터 찾기 / Find data in the currently active tab
  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  return (
    <div className="w-full">

      {/* 탭 네비게이션.  Tab navigation */}
      <div className="flex border-b border-gray-200 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTabId(tab.id)}
            className={`px-4 py-3 text-sm font-medium transition-colors ${
              activeTabId === tab.id
                ? 'border-b-2 border-blue-600 text-blue-600' // 탭 활성화 스타일 / Tab activation style
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 탭 컨텐츠 영역.  Tab content area */}
      <div className="min-h-[300px] p-4 bg-white rounded-lg border border-gray-100 shadow-sm">
        {activeTab.content}
      </div>
    </div>
  );
}
