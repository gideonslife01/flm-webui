'use client';

import { useEffect, useRef, useState } from 'react';
import { Bookmark, Copy, Flag, Share2, X } from 'lucide-react';

const menuItems = [
  { label: '공유하기/Share', icon: Share2 },
  { label: '링크 복사/Link Copy', icon: Copy },
  { label: '저장하기/Save', icon: Bookmark },
  { label: '신고하기/Report', icon: Flag },
  { label: '9S', icon: Share2 },
  { label: '2B', icon: Copy },
  { label: 'A2', icon: Bookmark },
  { label: '2E', icon: Flag },
  { label: 'Aloy', icon: Flag },
  { label: 'HorizonForbiddenWest', icon: Flag },
  { label: 'Arthor', icon: Flag },
  { label: 'RDR2', icon: Flag },
];

export function BottomSheetMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <>
    {/** Menu Button */}
    <div>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-xl bg-gray-900 px-5 py-3 font-semibold text-white hover:bg-gray-700"
      >
        메뉴 열기/Menu Open
      </button>

      {selectedItem && (
        <p className="mt-4 text-sm text-gray-500" role="status">
          선택한 메뉴/Selected Menu: {selectedItem}
        </p>
      )}

      {/** BottomSheet Menu */}
      <dialog
        ref={dialogRef}
        aria-labelledby="bottom-sheet-title"
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setIsOpen(false);
          }
        }}
        className="fixed inset-x-0 top-auto bottom-0 m-0 mx-auto max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-0 text-gray-950 shadow-2xl backdrop:bg-black/50 open:animate-[bottom-sheet-up_300ms_ease-out]"
      >
        <div className="mx-auto mt-3 h-1.5 w-10 rounded-full bg-gray-300" />

        <header className="flex items-center justify-between px-6 py-5">
          <h2 id="bottom-sheet-title" className="text-lg font-bold">
            메뉴 / Menu
          </h2>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="메뉴 닫기/Close Menu"
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        <div className="border-t border-gray-100 px-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-2">
          {menuItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setSelectedItem(label);
                setIsOpen(false);
              }}
              className="flex w-full items-center gap-4 rounded-xl px-3 py-4 text-left hover:bg-gray-100"
            >
              <Icon className="size-5 text-gray-500" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </dialog>

      <style>{`
        @keyframes bottom-sheet-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          dialog[open] { animation: none; }
        }
      `}</style>
    </div>
    </>
  );
}