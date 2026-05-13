'use client';

import { Transaction } from '@/types';
import { formatCurrency, formatTimestamp } from '@/utils/format';

interface TransactionDetailProps {
  transaction: Transaction;
  onClose: () => void;
}

export default function TransactionDetail({ transaction, onClose }: TransactionDetailProps) {
  const statusConfig = {
    success: { label: 'Successful', color: 'text-green-700', bg: 'bg-green-50', ring: 'ring-green-600/10', icon: '✓' },
    failed: { label: 'Failed', color: 'text-red-700', bg: 'bg-red-50', ring: 'ring-red-600/10', icon: '✕' },
    timeout: { label: 'Timed Out', color: 'text-amber-700', bg: 'bg-amber-50', ring: 'ring-amber-600/10', icon: '⏱' },
    processing: { label: 'Processing', color: 'text-blue-700', bg: 'bg-blue-50', ring: 'ring-blue-600/10', icon: '⋯' },
    idle: { label: 'Idle', color: 'text-gray-700', bg: 'bg-gray-50', ring: 'ring-gray-500/10', icon: '–' },
  };

  const config = statusConfig[transaction.status];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Transaction details"
      >
        <div className="relative px-6 pt-8 pb-6 text-center bg-gradient-to-b from-gray-50 to-white">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Close"
          >
            <svg className="w-4.5 h-4.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="text-3xl font-bold text-gray-900 mb-2">
            {formatCurrency(transaction.amount, transaction.currency)}
          </div>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ring-1 ring-inset ${config.bg} ${config.color} ${config.ring}`}>
            <span>{config.icon}</span>
            {config.label}
          </span>
        </div>

        <div className="px-6 pb-6 space-y-0">
          <DetailRow label="Transaction ID" value={transaction.id} mono />
          <DetailRow label="Card Holder" value={transaction.cardholderName} />
          <DetailRow label="Card" value={`•••• •••• •••• ${transaction.cardLastFour}`} />
          <DetailRow label="Status Message" value={transaction.message} />
          <DetailRow label="Attempts" value={`${transaction.attempts} of 3`} />
          <DetailRow label="Date & Time" value={formatTimestamp(transaction.timestamp)} />
        </div>

        <div className="px-6 pb-6">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-gray-100 text-gray-700 text-sm font-semibold hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between items-start gap-4 py-3 border-b border-gray-100 last:border-0">
      <span className="text-xs font-medium text-gray-400 uppercase tracking-wide shrink-0">{label}</span>
      <span className={`text-sm text-gray-800 text-right ${mono ? 'font-mono text-[11px] break-all' : ''}`}>
        {value}
      </span>
    </div>
  );
}
