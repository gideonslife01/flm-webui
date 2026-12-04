// app/dialog/page.tsx

'use client';

// compoents
import { Dialog } from '@/app/ui/_components/dialog';


export default function UIPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-6">
        <h1 className="text-xl font-bold">다이얼로그 / Dialog</h1>

        {/** Custom Dialog */}
        <Dialog
            onConfirm={() => {

                // 삭제 처리 로직을 여기에 작성합니다. / Write your delete action logic here.
                console.log('삭제 처리/Delete action performed');
            }}
        />
      </div>
    </main>
  )
}