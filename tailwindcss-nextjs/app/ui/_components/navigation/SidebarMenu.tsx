// app/ui/_components/navigation/SidebarMenu.tsx

'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  { label: '게임/Game', href: '/hmenu/game' },
  { label: '음악/Music', href: '/hmenu/music' },
  { label: '프로필/Profile', href: '/hmenu/profile' },
  { label: '문의/Help', href: '/hmenu/help' },
]

export function SidebarMenu() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-2 py-4">
      {LINKS.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={`px-4 py-3 rounded-lg transition-all ${
            pathname === l.href
              ? 'bg-gray-100 text-black font-bold'
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
          }`}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  )
}
