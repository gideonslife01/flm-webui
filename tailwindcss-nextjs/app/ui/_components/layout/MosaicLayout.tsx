'use client'
import { ReactNode } from 'react'
import { DoubleHeaderNav } from '@/app/ui/_components/navigation/DoubleHeaderNav'

export function MosaicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Menu */}
      <DoubleHeaderNav />

      <main className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-4">Mosaic Layout</h1>
        <div className="max-w-[1400px] mx-auto">
          {/*
            Grid 시스템:모바일: 1열,태블릿: 2열,PC: 4열
            Grid system: Mobile: 1 column, Tablet: 2 columns, PC: 4 columns
          */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[minmax(200px,auto)] md:auto-rows-[minmax(300px,auto)]">
            {children}
          </div>
        </div>
      </main>

      <footer className="bg-white py-10 border-t mt-10">
        <h1 className="text-2xl font-bold m-8">footer</h1>
      </footer>
    </>
  )
}
