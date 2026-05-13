'use client';

import { Currency } from '@/types';

interface CurrencySelectorProps {
  value: Currency;
  onChange: (currency: Currency) => void;
}

const currencies: { value: Currency; label: string; symbol: string }[] = [
  { value: 'INR', label: 'INR', symbol: '₹' },
  { value: 'USD', label: 'USD', symbol: '$' },
];

export default function CurrencySelector({ value, onChange }: CurrencySelectorProps) {
  return (
    <div className="flex rounded-lg overflow-hidden border border-gray-200 shadow-sm">
      {currencies.map((currency) => (
        <button
          key={currency.value}
          type="button"
          onClick={() => onChange(currency.value)}
          className={`px-3.5 py-2.5 text-sm font-semibold transition-all ${
            value === currency.value
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-inner'
              : 'bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-700'
          }`}
        >
          {currency.symbol} {currency.label}
        </button>
      ))}
    </div>
  );
}
