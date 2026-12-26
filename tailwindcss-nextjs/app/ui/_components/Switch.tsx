// app/ui/_components/Switch.tsx

import React from 'react';

interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export function Switch({
  checked = false,
  onChange,
  disabled,
  className = ""
}: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`
        relative inline-flex h-6 w-11 items-center rounded-full
        transition-colors duration-200 focus:outline-none
        ${checked ? 'bg-blue-600' : 'bg-gray-200'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
    >
      {/*  스위치 노브 (동그라미 버튼) / Switch knob (circular button) */}
      <span
        className={`
          block h-4 w-4 bg-white rounded-full transition-transform duration-200
          ${checked ? 'translate-x-6' : 'translate-x-1'}
          shadow-sm
        `}
      />
    </button>
  );
}
