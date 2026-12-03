// app/radio/page.tsx

// compoents
import { Radio } from '@/app/ui/_components/radio';

export default function UIPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-6">
        <h1 className="text-xl font-bold">라디오 버튼 / Radio Button</h1>

        {/** Radio Button */}
        <Radio lang="kor" />
        <Radio lang="eng" />
      </div>
    </main>
  )
}