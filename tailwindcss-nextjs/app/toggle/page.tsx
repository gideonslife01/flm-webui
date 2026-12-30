// app/toggle/page.tsx

'use client'
import { useState } from 'react';
import { Toggle } from '@/app/ui/_components/Toggle';

export default function Page() {

  // 토글 상태를 관리하는 상태값 추가
  // Add a state value to manage the toggle state
  const [is_enabled, setIsEnabled] = useState(false);
  const [is_enabled2, setIsEnabled2] = useState(false);

  return (
    <div className="flex h-screen">
      <main className="flex-1 mx-auto max-w-6xl px-6 py-20">
        <section className="mb-12">
          <h1 className="text-2xl font-bold mb-4">Toggle</h1>
          <p className="text-gray-500 mt-2">토글</p>
        </section>

        { /* Toggle 1 */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <Toggle
              initialValue={is_enabled}
              onChange={(val) => setIsEnabled(val)}
            />
            <span className="text-sm font-medium">
              현재 상태: {is_enabled ? 'ON' : 'OFF'}
            </span>
          </div>

          {/* 토글 결과 / Toggle result */}
          <div
            className={`mt-8 p-6 rounded-lg border-2 transition-all duration-300 ${
              is_enabled
                ? 'bg-green-50 border-green-500'
                : 'bg-gray-50 border-gray-200'
            }`}
          >
            <h2 className="text-lg font-bold">
              {is_enabled ? '✅ 기능 활성화됨' : '❌ 기능 비활성화됨'}
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              {is_enabled
                ? '토글이 켜져 있음.'
                : '토글이 꺼져 있음.'}
            </p>
          </div>
        </div>

        { /* Toggle 2 */}
        <div className="flex flex-col gap-4 mt-8">
          <div className="flex items-center gap-4">
            <Toggle
              initialValue={is_enabled2}
              onChange={(val) => setIsEnabled2(val)}
            />
            <span className="text-sm font-medium">
              Current Status: {is_enabled2 ? 'ON' : 'OFF'}
            </span>
          </div>

          {/* 토글 결과 / Toggle result */}
          <div
            className={`mt-8 p-6 rounded-lg border-2 transition-all duration-300 ${
              is_enabled2
                ? 'bg-yellow-50 border-yellow-500'
                : 'bg-gray-50 border-gray-200'
            }`}
          >
            <h2 className="text-lg font-bold">
              {is_enabled2 ? '✅ Activated' : '❌ inActiveated'}
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              {is_enabled2
                ? 'The toggle is on.'
                : 'The toggle is off.'}
            </p>
          </div>
        </div>

      </main>
    </div>
  );
}
