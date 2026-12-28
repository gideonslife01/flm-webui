"use client";

import React, { useState, useEffect, useRef } from 'react';
import { MENU_ITEMS, SUB_MENUS } from '@/app/ui/_constants/MenubarMenu';

export function MenuBar({ onSelect }: { onSelect: (id: string) => void }) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // 메뉴 전체 영역을 참조하기 위한 ref
  // ref to refer to the entire menu area
  const menuRef = useRef<HTMLDivElement>(null);

  // 클릭 외부 감지 로직
  // Logic for detecting clicks outside an element
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // 클릭된 대상이 menuRef로 지정된 영역 내부에 포함되어 있지 않다면
      // // If the clicked target is not contained within the area specified by menuRef
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenDropdown(null); // 드롭다운 메뉴 닫기 / Close drop-down menu
      }
    };

    // document 전체에 클릭 리스너 등록
    // Register a click listener on the entire document
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      // 언마운트 시 리스너 제거 / Remove listener upon unmounting
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    // menuRef를 div에 할당하여 영역을 지정합니다.
    // Assign menuRef to the div to define the area.
    <div ref={menuRef} className="w-full border-b bg-white/95 backdrop-blur px-4 py-1">
      <div className="flex items-center space-x-4">
        <div className="h-6 w-px bg-gray-200" />
        <div className="flex space-x-2">
          {MENU_ITEMS.map((item) => (
            <div key={item.id} className="relative">
              <button
                onClick={() => setOpenDropdown(openDropdown === item.id ? null : item.id)}
                className="px-2 py-1 text-sm hover:bg-gray-100 rounded"
              >
                {item.label}
              </button>

              {openDropdown === item.id && (
                <div className="absolute top-full left-0 mt-1 w-40 bg-white border shadow-lg rounded py-1 z-50">
                  {SUB_MENUS[item.id].map((subItem, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        onSelect(subItem);
                        setOpenDropdown(null);
                      }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-600"
                    >
                      {subItem}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
