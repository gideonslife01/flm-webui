//app/spinner/page.tsx

'use client'
import { useState, useEffect } from 'react'
import { SpinnerUI } from '@/app/ui/_components/spinner'

export default function UIPage() {
  // 로딩 상태를 관리하는 변수
  // A variable that manages the loading state
  const [isLoading, setIsLoading] = useState(true)

  // 3초(3000ms) 후에 로딩이 완료된 것처럼 시뮬레이션
  // Simulate loading completion after 3 seconds (3000ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 6000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-6">
        <h1 className="text-xl font-bold">
          {isLoading ? '로딩 중/Loading(Spinner)...' : '데이터 로드 완료!/Data loading complete!'}
        </h1>

        {isLoading ? (
          // --- Spinner ---
          <>
            <p className="text-sm text-gray-500">Spinner Basic</p>
            <SpinnerUI />

            <p className="text-sm text-gray-500">Spinner Pulse</p>
            <SpinnerUI variant="pulse" />

            <p className="text-sm text-gray-500">Spinner Dots</p>
            <SpinnerUI variant="dots" size="w-12 h-12" color="text-green-500" />

            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded">
                <SpinnerUI variant="dots" size="w-5 h-5" color="text-orange-500"/>
            </button>

          </>
        ) : (
          // --- 로딩 완료 후 보여주는 실제 데이터 ----
          // --- Actual data displayed after loading is complete ---
          <>
            <div className="p-3 bg-blue-50 border border-blue-100 rounded-md">
                <p className="text-blue-700">
                  성공적으로 데이터를 가져왔습니다!<br />
                  Data has been successfully retrieved.</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white">
                User
              </div>
              <div className="space-y-1">
                <p className="font-bold">사용자 이름/User name</p>
                <p className="text-sm text-gray-500">@username</p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-md">
                <p className="text-gray-600">
                  이 부분은 실제 데이터가 채워진 영역입니다.<br />
                  This section is an area populated with actual data.</p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
