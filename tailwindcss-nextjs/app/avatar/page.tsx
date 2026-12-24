import { Avatar } from '@/app/ui/_components/Avatar';

export default function AvatarPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* 헤더 / Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Avatar 컴포넌트 / Avatar Component</h1>
          <p className="mt-2 text-gray-600">
            사용자 프로필 이미지 및 이니셜 폴백(Fallback)을 표시하는 UI 컴포넌트 예시입니다.<br />
            This is an example of a UI component that displays a user profile image with an initial-based fallback.
          </p>
        </div>

        {/* 1. 사이즈별 비교 / Comparison by size */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">1. Sizes (크기 옵션 / Size Options)</h2>
          <div className="flex flex-wrap items-end gap-6">
            <div className="flex flex-col items-center gap-2">
              <Avatar src="https://randomuser.me/api/portraits/men/75.jpg" name="홍길동" size="sm" />
              <span className="text-xs text-gray-500 font-mono">sm (32px)</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar src="https://randomuser.me/api/portraits/men/75.jpg" name="홍길동" size="md" />
              <span className="text-xs text-gray-500 font-mono">md (40px)</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar src="https://randomuser.me/api/portraits/men/75.jpg" name="홍길동" size="lg" />
              <span className="text-xs text-gray-500 font-mono">lg (48px)</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar src="https://randomuser.me/api/portraits/men/75.jpg" name="홍길동" size="xl" />
              <span className="text-xs text-gray-500 font-mono">xl (56px)</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar src="https://randomuser.me/api/portraits/men/75.jpg" name="홍길동" size="2xl" />
              <span className="text-xs text-gray-500 font-mono">2xl (64px)</span>
            </div>
          </div>
        </section>

        {/* 2. 이니셜 폴백 (이미지 없음) / Initial fallback (no image) */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">2. Fallback Initials (이미지 없을 때 / When there is no image)</h2>
          <div className="flex flex-wrap items-center gap-4">
            <Avatar name="9S" size="lg" />
            <Avatar name="nier automata" size="lg" />
            <Avatar name="2B" size="lg" className="bg-blue-50 border-blue-200 text-blue-600" />
            <Avatar size="lg" /> {/* 이름도 없을 때 '?' 표시 / A '?' symbol when there is no name */}
          </div>
        </section>

        {/* 3. 실전 활용 예시 (유저 카드, 온라인 상태 표시, 아바타 그룹) */}
        {/* 3. Practical Use Cases (User Cards, Online Status Indicators, Avatar Groups) */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
          <h2 className="text-lg font-semibold text-gray-800">3. 실전 UI 활용 예시 / Examples of UI in Practical Application</h2>

          {/* 유저 프로필 카드 / User Profile Card */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3.5">
              {/* 온라인 상태 뱃지 조합 / Online Status Badge Combinations */}
              <div className="relative">
                <Avatar
                  src="https://randomuser.me/api/portraits/men/75.jpg"
                  name="홍길동"
                  size="lg"
                  className="ring-2 ring-blue-500 ring-offset-2"
                />
                <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 ring-2 ring-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">홍길동 (Frontend Dev)</p>
                <p className="text-xs text-gray-500">hong.gildong@example.com</p>
              </div>
            </div>
            <span className="px-2.5 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
              온라인 / Online
            </span>
          </div>

          {/* 겹쳐진 아바타 그룹 / Overlapped Avatar Group */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">프로젝트 참여 멤버 / Project Team Members (Avatar Group)</p>
            <div className="flex -space-x-3">
              <Avatar
                src="https://randomuser.me/api/portraits/men/75.jpg"
                name="Hong gil dong"
                size="md"
                className="ring-2 ring-white"
              />
              <Avatar
                src="https://randomuser.me/api/portraits/women/75.jpg"
                name="Kim kyeong hee"
                size="md"
                className="ring-2 ring-white"
              />
              <Avatar
                name="nier automata"
                size="md"
                className="ring-2 ring-white bg-indigo-100"
              />
              <div className="w-10 h-10 rounded-full bg-gray-800 text-white text-xs font-medium flex items-center justify-center ring-2 ring-white z-10">
                +5
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
