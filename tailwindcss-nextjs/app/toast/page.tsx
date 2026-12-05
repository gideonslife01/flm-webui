// app/toast/page.tsx

import { Toast } from '@/app/ui/_components/toast';

export default function UIPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="flex w-full max-w-sm flex-col gap-6 rounded-2xl bg-white p-6 shadow-lg">
        <h1 className="text-xl font-bold">토스트 알림 / Toast Message</h1>
        
        {/** Toast Component */}
        <Toast message="저장되었습니다 / Saved" duration={3000}>

          <button
            type="button"
            className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
          >
            저장하기 / Save
          </button>


        </Toast>
      </div>
    </main>
  );
}