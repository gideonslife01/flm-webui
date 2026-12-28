// app/ui/_constants/MenuBarMenu.ts

import React from 'react';

export type MenuItem = {
  label: string;
  id: string;
};

export type ContentType = {
  view?: React.ReactNode;
  action?: () => void;
};

const aboutAction = (msg:string) => {
  alert(msg);
};
export const MENU_ITEMS: MenuItem[] = [
  { label: 'File', id: 'file' },
  { label: 'Edit', id: 'edit' },
  { label: 'View', id: 'view' },
  { label: 'Help', id: 'help' },
];

export const SUB_MENUS: Record<string, string[]> = {
  file: ['New File', 'Open', 'Save', 'Export'],
  edit: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste'],
  view: ['Toggle Sidebar', 'Full Screen', 'Zoom In'],
  help: ['Documentation', 'Contact Support', 'About'],
};

export const CONTENT_MAP: Record<string, ContentType> = {
  'New File': {
    view: (
      <div className="p-4 bg-blue-50 border border-blue-200 rounded">
        <h3 className="font-bold">New File</h3>
        <p>새 파일을 생성하는 화면입니다.</p><br />
        <p>This is the screen for creating a new file.</p>
      </div>
    ),
  },
  'Undo': {
    view: (
      <div className="p-4 bg-green-50 border border-green-200 rounded">
        <h3 className="font-bold">Undo</h3>
        <p>실행 취소 기능을 실행합니다.</p><br />
        <p>Executes the undo function.</p>
      </div>
    ),
  },
  'Toggle Sidebar': {
    view: (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
        <h3 className="font-bold">View</h3>
        <p>뷰 설정 모드입니다.</p><br />
        <p>This is view setting mode.</p>
      </div>
    ),
  },
  'Documentation': {
    view: (
      <div className="p-4 bg-purple-50 border border-purple-200 rounded">
        <h3 className="font-bold">Help</h3>
        <p>도움말 페이지로 이동합니다.</p><br />
        <p>Go to the help page.</p>
      </div>
    ),
  },
  'Export': {
    action: () => aboutAction("Custom Message"),
  },
  'About': {
    action: () => alert("이 애플리케이션은 데모 버전입니다.\nThis application is a demo version. (v1.0.0)"),
  },
  'default': {
    view: (
      <div className="p-4">
        <p className="text-gray-500">메뉴를 선택하면 이곳의 내용이 변경됩니다.</p><br />
        <p className="text-gray-500">Selecting a menu item will change the content here.</p>
      </div>
    ),
  },
};
