'use client';

import { Transaction } from '@/types';
import { formatCurrency, formatTimestamp } from '@/utils/format';

interface TransactionHistoryProps {
  transactions: Transaction[];
  onSelect: (transaction: Transaction) => void;
}

export default function TransactionHistory({ transactions, onSelect }: TransactionHistoryProps) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4">
        <div className="w-14 h-14 rounded-full bg-violet-50 flex items-center justify-center mb-4">
          <svg className="w-6 h-6 text-violet-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-sm font-medium text-gray-500">No transactions yet</p>
        <p className="text-xs text-gray-400 mt-1">Your payment history will appear here</p>
      </div>
    );
  }

  return (
    <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1 custom-scrollbar">
      {transactions.map((tx) => (
        <button
          key={`${tx.id}-${tx.timestamp}`}
          onClick={() => onSelect(tx)}
          className="group w-full text-left p-3.5 rounded-xl border border-gray-100 bg-gray-50/60 hover:bg-violet-50/50 hover:border-violet-200 hover:shadow-md hover:shadow-violet-100/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:ring-offset-1"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <StatusIcon status={tx.status} />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {formatCurrency(tx.amount, tx.currency)}
                </p>
                <p className="text-[11px] text-gray-400 font-mono truncate">
                  {tx.id.slice(0, 8)}
                </p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <StatusBadge status={tx.status} />
              <p className="text-[11px] text-gray-400 mt-1.5">
                {formatTimestamp(tx.timestamp)}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between mt-2.5 pt-2.5 border-t border-gray-100">
            <span className="text-[11px] text-gray-500">
              {tx.cardholderName} • ****{tx.cardLastFour}
            </span>
            <svg className="w-4 h-4 text-gray-300 group-hover:text-violet-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>
      ))}
    </div>
  );
}

function StatusIcon({ status }: { status: Transaction['status'] }) {
  const config = {
    success: {
      bg: 'bg-emerald-50',
      icon: (
        <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      ),
    },
    failed: {
      bg: 'bg-red-50',
      icon: (
        <svg className="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      ),
    },
    timeout: {
      bg: 'bg-amber-50',
      icon: (
        <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    processing: {
      bg: 'bg-blue-50',
      icon: (
        <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-500 rounded-full animate-spin" />
      ),
    },
    idle: {
      bg: 'bg-gray-50',
      icon: (
        <div className="w-2 h-2 rounded-full bg-gray-400" />
      ),
    },
  };

  const { bg, icon } = config[status];

  return (
    <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center shrink-0`}>
      {icon}
    </div>
  );
}

function StatusBadge({ status }: { status: Transaction['status'] }) {
  const styles = {
    success: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    failed: 'bg-red-50 text-red-700 ring-red-200',
    timeout: 'bg-amber-50 text-amber-700 ring-amber-200',
    processing: 'bg-blue-50 text-blue-700 ring-blue-200',
    idle: 'bg-gray-50 text-gray-600 ring-gray-200',
  };

  const labels = {
    success: 'Success',
    failed: 'Failed',
    timeout: 'Timeout',
    processing: 'Processing',
    idle: 'Idle',
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ring-1 ring-inset ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}
