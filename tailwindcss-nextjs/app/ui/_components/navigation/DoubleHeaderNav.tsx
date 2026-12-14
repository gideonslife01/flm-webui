// app/ui/_components/navigation/DoubleHeaderNav.tsx

'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

/**
 * 보조 메뉴 (주 메뉴 위의 메뉴)
 * Secondary menu (menu above the main menu)
 */
const TOP_LINKS = [
  { label: '공지사항/Notice', href: '/notice' },
  { label: '언어선택/Language', href: '/lang' },
  { label: '로그인/Login', href: '/login' },
]

/**
 * 메인 메뉴 / Main Menu
 */
const MAIN_LINKS = [
  { label: '게임/Game', href: '/hmenu/game' },
  { label: '음악/Music', href: '/hmenu/music' },
  { label: '프로필/Profile', href: '/hmenu/profile' },
  { label: '문의/Help', href: '/hmenu/help' },
]

export function DoubleHeaderNav() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-[100]">
      {/* [Top Row] Secondary Navigation */}
      <div className="bg-gray-50 border-b border-gray-100 py-1.5">
        <div className="mx-auto max-w-6xl px-6 flex justify-end gap-4">
          {TOP_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[11px] text-gray-500 hover:text-gray-900 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>

      {/* [Main Row] Primary Navigation */}
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <a href="/hmenu" className="text-xl font-black">
          freelifemakers
        </a>

        {/* PC Navigation */}
        <nav className="hidden md:flex gap-6">
          {MAIN_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium ${
                pathname === l.href ? 'text-black font-bold underline' : 'text-gray-600'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onPointerUp={() => setMobileOpen((v) => !v)}
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 active:bg-gray-200 touch-manipulation"
          >
            <span className="text-xl">{mobileOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="md:hidden absolute top-24 left-0 w-full bg-white border-t px-6 py-6 flex flex-col gap-2 shadow-xl">
          <div className="text-xs text-green-600 bg-green-50 p-2 rounded">Menu</div>
          {MAIN_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 font-medium"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
