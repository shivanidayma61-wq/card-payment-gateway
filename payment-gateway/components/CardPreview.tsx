'use client';

import { CardType, PaymentFormData } from '@/types';
import { detectCardType } from '@/utils/card';

interface CardPreviewProps {
  form: PaymentFormData;
}

export default function CardPreview({ form }: CardPreviewProps) {
  const cardType = detectCardType(form.cardNumber.replace(/\s/g, ''));

  const displayNumber = form.cardNumber || '•••• •••• •••• ••••';
  const displayName = form.cardholderName || 'YOUR NAME';
  const displayExpiry = form.expiryDate || 'MM/YY';

  return (
    <div className={`relative w-full max-w-[380px] aspect-[1.586/1] rounded-2xl p-6 flex flex-col justify-between overflow-hidden shadow-2xl transition-all duration-500 ${getCardGradient(cardType)}`}>
      <div className="absolute inset-0 opacity-[0.07]">
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full border-[20px] border-white" />
        <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full border-[16px] border-white" />
      </div>

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50" />

      <div className="flex justify-between items-start relative z-10">
        <div className="flex flex-col gap-0.5">
          <div className="w-11 h-8 rounded-md bg-gradient-to-br from-yellow-200 via-yellow-300 to-yellow-500 shadow-sm" />
          <div className="w-8 h-1 rounded-full bg-white/20 mt-1" />
        </div>
        <CardBadge type={cardType} />
      </div>

      <div className="relative z-10 space-y-4">
        <p className="text-white text-lg sm:text-xl tracking-[0.2em] font-mono drop-shadow-sm">
          {displayNumber}
        </p>

        <div className="flex justify-between items-end">
          <div>
            <p className="text-white/50 text-[9px] uppercase tracking-widest font-semibold mb-0.5">Card Holder</p>
            <p className="text-white text-sm font-medium truncate max-w-[180px] tracking-wide">
              {displayName.toUpperCase()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-white/50 text-[9px] uppercase tracking-widest font-semibold mb-0.5">Expires</p>
            <p className="text-white text-sm font-medium tracking-wide">{displayExpiry}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardBadge({ type }: { type: CardType }) {
  switch (type) {
    case 'visa':
      return (
        <div className="flex flex-col items-end">
          <span className="text-white font-extrabold text-2xl italic tracking-tight leading-none drop-shadow-md">VISA</span>
        </div>
      );
    case 'mastercard':
      return (
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-red-500 opacity-90 shadow-sm" />
          <div className="w-8 h-8 rounded-full bg-yellow-400 opacity-90 -ml-3.5 shadow-sm" />
        </div>
      );
    case 'amex':
      return (
        <div className="bg-white/10 backdrop-blur-sm px-2.5 py-1 rounded-md">
          <span className="text-white font-bold text-xs tracking-widest">AMEX</span>
        </div>
      );
    default:
      return (
        <div className="bg-white/10 backdrop-blur-sm px-2.5 py-1 rounded-md">
          <span className="text-white/60 text-xs font-medium">CARD</span>
        </div>
      );
  }
}

function getCardGradient(type: CardType): string {
  switch (type) {
    case 'visa':
      return 'bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900';
    case 'mastercard':
      return 'bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900';
    case 'amex':
      return 'bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-900';
    default:
      return 'bg-gradient-to-br from-slate-500 via-slate-600 to-slate-800';
  }
}
