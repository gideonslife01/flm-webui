//app/accordion/page.tsx
import { Accordion } from '../ui/_components/Accordion';


 const faqData = [
   { title: '질문 1/Question 1', content: <p>첫 번째 질문에 대한 상세한 답변입니다./<br />Here is a detailed answer to the first question.</p> } ,
   { title: '질문 2/Question 2', content: <p>두 번째 질문에 대한 상세한 답변입니다./<br />Here is a detailed answer to the second question.</p> }
 ]

export default function UIPage() {
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-6">
        <h1 className="text-xl font-bold">Accordion(FAQ)</h1>

         {/** Accrodion FAQ */}
         <Accordion items={faqData} />

        </div>
      </div>
    </>
  )
}
