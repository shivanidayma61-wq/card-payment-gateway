'use client';

import { useId } from 'react';

interface CardInputProps {
  label: string;
  value: string;
  error?: string;
  touched?: boolean;
  placeholder?: string;
  maxLength?: number;
  inputMode?: 'text' | 'numeric' | 'decimal';
  autoComplete?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
}

export default function CardInput({
  label,
  value,
  error,
  touched,
  placeholder,
  maxLength,
  inputMode = 'text',
  autoComplete,
  onChange,
  onBlur,
}: CardInputProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const showError = touched && error;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        id={id}
        type="text"
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        inputMode={inputMode}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={showError ? 'true' : undefined}
        aria-describedby={showError ? errorId : undefined}
        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm transition-all outline-none focus:ring-2 ${
          showError
            ? 'border-red-300 bg-red-50/30 focus:ring-red-500/20 focus:border-red-400'
            : 'border-gray-200 bg-gray-50/50 hover:border-gray-300 focus:border-blue-400 focus:ring-blue-500/20 focus:bg-white'
        }`}
      />
      {showError && (
        <p id={errorId} className="text-xs text-red-600 font-medium" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
