//app/ui/_components/radio.tsx

'use client';

import { useId, useState } from 'react';

const optionskor = [
  { value: 'development', label: '개발' },
  { value: 'game', label: '게임' },
  { value: 'music', label: '음악' },
];

const optionseng = [
  { value: 'development', label: 'Development' },
  { value: 'game', label: 'Game' },
  { value: 'music', label: 'Music' },
];

interface RadioProps {
  lang?: 'kor' | 'eng';
}

export function Radio({ lang = 'kor' }: RadioProps) {
  const [selected, setSelected] = useState('');
  const groupName = useId();
  const options = lang === 'eng' ? optionseng : optionskor;

  const selectedLabel = options.find(
    (option) => option.value === selected,
  )?.label;

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-1 text-sm font-bold text-gray-700">
        {lang === 'eng' ? 'Interests' : '관심 분야'}
      </legend>

      {options.map((option) => (
        <label
          key={option.value}
          className="flex cursor-pointer items-center gap-3 text-sm text-gray-700"
        >
          <input
            type="radio"
            name={groupName}
            value={option.value}
            checked={selected === option.value}
            onChange={() => setSelected(option.value)}
            className="size-4 accent-blue-600"
          />
          {option.label}
        </label>
      ))}

      <p className="text-xs text-gray-400">
        {lang === 'eng' ? 'Selected item' : '선택 항목'}:{' '}
        {selectedLabel ?? (lang === 'eng' ? 'None' : '없음')}
      </p>
    </fieldset>
  );
}