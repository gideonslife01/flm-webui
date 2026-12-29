'use client'
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight} from 'lucide-react';
import { MENU_ITEMS } from '@/app/ui/_constants/SidebarMenuData';

export function Sidebar({ onSelect = () => { } }: { onSelect: (id: string) => void }) {
  const [isExpanded, setIsExpanded] = useState(true);

  const toggleSidebar = () => setIsExpanded(!isExpanded);

  return (
    <div className={`h-screen bg-white border-r border-gray-200 transition-all duration-300 ${isExpanded ? 'w-64' : 'w-20'}`}>
      <div className="flex items-center justify-between p-4 border-b">
        {isExpanded && <span className="font-bold text-xl">My App</span>}
        <button onClick={toggleSidebar} className="p-1.5 rounded-md hover:bg-gray-100">
          {isExpanded ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      <nav className="mt-4">
        {MENU_ITEMS.map((item) => (
          <div
            key={item.id}
            onClick={() => { // id를 부모에게 전달 / Pass the ID to the parent
              if (typeof onSelect === 'function') {
                onSelect(item.id);
              }
            }}
            className="flex items-center p-4 hover:bg-gray-50 cursor-pointer transition-colors"
          >
            <div className="min-w-[20px]">{item.icon}</div>
            {isExpanded && <span className="ml-4">{item.label}</span>}
          </div>
        ))}
      </nav>
    </div>
  );
}
