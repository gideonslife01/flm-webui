//app/tabs/page.tsx

import { TabSection } from '@/app/ui/_components/Tabs';

// 탭 컴포넌트 / Tab Component
const OverviewContent = () => (
  <div>
    <h2 className="text-xl font-bold">Summary</h2>
    <p className="mt-2 text-gray-600">Summary content</p>
  </div>
);

const DetailContent = () => (
  <div>
    <h2 className="text-xl font-bold">Info</h2>
    <p className="mt-2 text-gray-600">Info. content</p>
  </div>
);

const HistoryContent = () => (
  <div>
    <h2 className="text-xl font-bold">Activity</h2>
    <p className="mt-2 text-gray-600">Activity content</p>
  </div>
);

// 탭의 정의를 리스트로 관리 / Manage tab definitions as a list
const tabData = [
  { id: 'overview', label: 'Summary', content: <OverviewContent /> },
  { id: 'detail', label: 'Info', content: <DetailContent /> },
  { id: 'history', label: 'Activity', content: <HistoryContent /> },
];

export default function tabsPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-8">Tabs</h1>

      {/* 탭 섹션을 호출하여 사용 / Call and use the tab section */}
      <TabSection tabs={tabData} />

      { /* defautTabid 사용 / Use defaultTabId */}
      <TabSection tabs={tabData} defaultTabId='detail'/>
    </div>
  );
}
