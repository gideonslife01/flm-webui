// app/ui/_components/Toggle.tsx
'use client';

import React from 'react';

interface ToggleProps {
  initialValue?: boolean;
  onChange?: (value: boolean) => void;
}

export const Toggle = ({ initialValue = false, onChange }: ToggleProps) => {
  const [isOn, setIsOn] = React.useState(initialValue);

  const handleToggle = () => {
    const nextState = !isOn;
    setIsOn(nextState);
    if (onChange) {
      onChange(nextState);
    }
  };

  return (
    <button
      onClick={handleToggle}
      aria-pressed={isOn}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
        isOn ? 'bg-blue-600' : 'bg-gray-300'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          isOn ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
};
