// app/ui/_components/toast.tsx

'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ToastProps {
  message: string;
  duration?: number;
  children: ReactNode;
}

export function Toast({
  message,
  duration = 3000,
  children,
}: ToastProps) {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  function showToast() {
    setIsVisible(true);

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => {
      setIsVisible(false);
      timeoutRef.current = null;
    }, duration);
  }

  function closeToast() {
    setIsVisible(false);

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <>
    {/** Clickable Area */}
      <div onClick={showToast}>{children}</div>

      {isVisible && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-30 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-lg"
        >
          <span
            aria-hidden="true"
            className="flex size-5 items-center justify-center rounded-full bg-green-500 text-xs font-bold"
          >
            ✓
          </span>

          <span>{message}</span>

          <button
            type="button"
            onClick={closeToast}
            aria-label="알림 닫기"
            className="ml-2 text-gray-300 hover:text-white"
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}