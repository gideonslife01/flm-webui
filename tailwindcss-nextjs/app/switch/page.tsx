// app/ui/_components/Switch.tsx

'use client'
import { useState } from 'react';
import { Switch } from '@/app/ui/_components/Switch';

export default function SettingsPage() {
  const [isPushEnabled1, setIsPushEnabled1] = useState(true);
  const [isPushEnabled2, setIsPushEnabled2] = useState(false);
  const [isPushEnabled3, setIsPushEnabled3] = useState(false);

  return (
    <div className="p-8 max-w-md">
      <h2 className="text-lg font-bold mb-4">Switch</h2>

      <div className="flex items-center justify-between p-4 border rounded-lg">
        <span>Switch label1</span>
        <Switch
          checked={isPushEnabled1}
          onChange={(val) => setIsPushEnabled1(val)}
        />
      </div>
      <p className="mt-2 text-sm text-gray-500">
        Switch Test(true/false): {String(isPushEnabled1)}<br />
        Switch Test(message): {isPushEnabled1 ? '활성화됨/Activated' : '비활성화됨/InActiveted'}
      </p>

      <div className="mt-8 flex items-center justify-between p-4 border rounded-lg">
        <span>Switch label2</span>
        <Switch
          checked={isPushEnabled2}
          onChange={(val) => setIsPushEnabled2(val)}
        />
      </div>
      <p className="mt-2 text-sm text-gray-500">
        Switch Test(true/false): {String(isPushEnabled2)}<br />
        Switch Test(message): {isPushEnabled2 ? '활성화됨/Activated' : '비활성화됨/InActiveted'}
      </p>

      <div className="mt-8 flex items-center justify-between p-4 border rounded-lg">
        <span>Switch label3(default)</span>
        <Switch />
      </div>
      <p className="mt-2 text-sm text-gray-500">
        Switch Test(true/false): {String(isPushEnabled3)}<br />
        Switch Test(message): {isPushEnabled3 ? '활성화됨/Activated' : '비활성화됨/InActiveted'}
      </p>

      <div className="mt-8 flex items-center justify-between p-4 border rounded-lg">
        <span>Switch label4(disabled)</span>
        <Switch disabled/>
      </div>
      <p className="mt-2 text-sm text-gray-500">
        커서모양이 🚫 이 형태로 바뀝니다.<br />
        The cursor changes to this shape: 🚫.
      </p>
    </div>
  );
}
