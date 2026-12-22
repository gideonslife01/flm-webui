'use client'
import React, { useState } from 'react';
import { Home, Search, User, Settings } from 'lucide-react'; // 아이콘 라이브러리 (필요에 따라 변경 가능)
import { useRouter } from 'next/navigation';

// 타입 정의
type Items = {
  label: string;
  icon: React.ElementType;
  path: string;
};

const ITEMS: Items[] = [
  { label: '홈/Home', icon: Home, path: '/bottomnavmenu' },
  { label: '검색/Search', icon: Search, path: '/search' },
  { label: '마이페이지/My page', icon: User, path: '/profile' },
  { label: '설정/Settings', icon: Settings, path: '/settings' },
];

export const BottomNavMenu: React.FC = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(ITEMS[0].path);

  const handleTabClick = (path: string) => {
    setActiveTab(path);
    router.push(path);
    console.log(`Navigating to: ${path}`);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
      <div className="max-w-md mx-auto flex justify-between items-center">
        {ITEMS.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeTab === item.path;

          return (
            <button
              key={index}
              onClick={() => handleTabClick(item.path)}
              className={`flex flex-col items-center justify-center w-full py-2 space-y-1 ${
                isActive ? 'text-blue-600' : 'text-gray-500'
              }`}
            >
              <Icon size={24} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
