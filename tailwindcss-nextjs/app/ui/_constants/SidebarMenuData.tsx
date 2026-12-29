import React from 'react';
import { Home, Users, Search, Settings, Heart } from 'lucide-react';

// 메뉴 아이템 타입 / Menu item type
export type MenuItem = {
  icon:React.ReactNode ;
  label: string;
  id: string;
};

// 컨텐츠 타입 (뷰 또는 액션)
// Content type (view or action)
export type ContentType = {
  view?: React.ReactNode;
  action?: () => void;
};

// About 사용자 정의 함수
// About User-Defined Functions
const aboutAction = (msg:string) => {
  alert(msg);
}
// 사이드바 아이콘 메뉴
// Sidebar icon menu
export const MENU_ITEMS: MenuItem[] = [
  { icon: <Home size={20} />, label: 'Home', id: 'home' },
  { icon: <Users size={20} />, label: 'Team', id: 'team' },
  { icon: <Search size={20} />, label: 'Search', id: 'search' },
  { icon: <Settings size={20} />, label: 'Settings', id: 'settings' },
  { icon: <Heart size={20} />, label: 'About', id: 'about' },
];

// 실제 화면에 나올 내용과 기능
// Content and functionality to appear on the actual screen
export const CONTENT_MAP: Record<string, ContentType> = {
  'home': {
    view:
      <div className="p-4">
        홈 화면입니다.<br />
        This is the home screen.
      </div>,
  },
  'team': {
    view:
      <div className="p-4">
        팀 관리 페이지입니다.<br />
        This is the team management page.
      </div>,
  },
  'search': {
    view:
      <div className="p-4">
        검색 결과 페이지입니다.<br />
        This is the search results page.
      </div>,
  },
  'settings': {
    view:
      <div className="p-4">
        설정 페이지입니다.<br />
        This is the settings page.
      </div>,
  },
  'about': {
    //action: () => alert("버전 1.0.0 정보\nVersion 1.0.0"),
    action: () => aboutAction("버전 1.0.0 정보\nVersion 1.0.0"),
  },
  'default': {
    view:
      <div className="p-4 text-gray-500">
        메뉴를 선택해주세요.<br />
        Please select a menu item.
      </div>,
  },
};
