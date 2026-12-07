//app/ui/_components/Accordion.tsx

'use client'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface AccordionItem {
  title: string
  content: React.ReactNode
}

interface AccordionProps {
  items: AccordionItem[]
}

export function Accordion({ items }: AccordionProps) {
  // 어떤 인덱스가 열려있는지 저장 (null이면 모두 닫힘)
  // Stores which index is currently open (null if all are closed)
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  const handleToggle = (index: number) => {
    setExpandedIndex(prev => (prev === index ? null : index))
  }

  return (
    <div className="w-full max-w-2xl mx-auto border border-gray-200 rounded-xl overflow-hidden">
      {items.map((item, index) => {
        const isExpanded = expandedIndex === index

        return (
          <div
            key={index}
            className={`border-b border-gray-100 last:border-none transition-all duration-300 ${
              isExpanded ? 'bg-white' : 'bg-gray-50/30'
            }`}
          >
            <button
              onClick={() => handleToggle(index)}
              className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-100/50 transition-colors"
            >
              <span className="font-bold text-lg text-gray-900">{item.title}</span>
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100">
                <ChevronDown
                  className={`w-5 h-5 text-gray-600 transition-transform duration-300 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              </div>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
              }`}
            >

              <div className="p-5 pt-0 pb-6 text-gray-600 leading-relaxed bg-white">
                {item.content}
              </div>
            </div>

          </div>
        )
      })}
    </div>
  )
}

/**
 * 사용 예시:
 *
 * const faqData = [
 *   { title: '질문 1', content: <p>첫 번째 질문에 대한 상세한 답변입니다.</p> } ,
 *   { title: '질문 2', content: <p>두 번째 질문에 대한 상세한 답변입니다.</p> }
 * ]
 *
 * <Accordion items={faqData} />
 */
