//app/spinner/page.tsx

'use client'
import { useState, useEffect } from 'react'
import { ProgressBar } from '@/app/ui/_components/progressBar'

export default function UIPage() {
  // 로딩 상태를 관리하는 변수
  // A variable that manages the loading state
  const [isLoading, setIsLoading] = useState(true)

  // 프로그램스바 값을 관리하는 변수
  // A variable that manages the progress bar value
  const [progress, setProgress] = useState(0)

  // 3초(3000ms) 후에 로딩이 완료된 것처럼 시뮬레이션
  // Simulate loading completion after 3 seconds (3000ms)
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setIsLoading(false)
//     }, 10000)
//
//     return () => clearTimeout(timer)
//   }, [])

useEffect(() => {
  // 10초 동안 100(%)까지 채워지는 시뮬레이션
  // A simulation that fills up to 100(%) over 10 seconds
  const interval = setInterval(() => {
    setProgress((prev) => {
      if (prev >= 100) {
        clearInterval(interval)
        setIsLoading(false);
        return 100
      }
      return prev + 1
    })
  }, 100) // 100ms마다 1%씩 증가 / Increases by 1% every 100ms

  return () => clearInterval(interval)
}, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-6">
        <h1 className="text-xl font-bold">
          {isLoading ? '로딩 중/Loading(Progress Bar)...' : '데이터 로드 완료!/Data loading complete!'}
        </h1>

        {isLoading ? (
          // --- Progress Bar ---
          <>
            <p className="text-sm text-gray-500">Progress Bar Basic</p>
            <ProgressBar progress={progress}  />

            <p className="text-sm text-gray-500">Progress Bar Custom</p>
             <ProgressBar
               progress={progress}
               height="h-8"
               fillColor="bg-green-500"
               trackColor="bg-green-100"
               showPercentage={false}
             />

            <p className="text-sm text-gray-500">Progress Bar Line</p>
            <ProgressBar progress={progress} height="h-2" showPercentage={false} />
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
