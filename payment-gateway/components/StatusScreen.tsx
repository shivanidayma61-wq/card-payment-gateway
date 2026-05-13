'use client';

import { useEffect, useRef } from 'react';
import { PaymentStatus } from '@/types';

interface StatusScreenProps {
  status: PaymentStatus;
  message: string;
  attempts: number;
  maxAttempts: number;
  onRetry: () => void;
  onNewPayment: () => void;
}

export default function StatusScreen({
  status,
  message,
  attempts,
  maxAttempts,
  onRetry,
  onNewPayment,
}: StatusScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== 'idle') {
      containerRef.current?.focus();
    }
  }, [status]);

  if (status === 'success') {
    return (
      <div ref={containerRef} tabIndex={-1} className="flex flex-col items-center gap-5 py-16 outline-none" role="status" aria-live="polite">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center shadow-lg shadow-green-100">
            <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-sm">
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-900">Payment Successful!</h2>
          <p className="text-gray-500 mt-2 max-w-xs">{message}</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-100">
          <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
          <span className="text-xs font-medium text-green-700">Transaction verified and confirmed</span>
        </div>
        <button
          onClick={onNewPayment}
          className="mt-4 px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/25 transition-all hover:shadow-xl hover:shadow-blue-500/30 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Make Another Payment
        </button>
      </div>
    );
  }

  if (status === 'failed' || status === 'timeout') {
    const canRetry = attempts < maxAttempts;

    return (
      <div ref={containerRef} tabIndex={-1} className="flex flex-col items-center gap-5 py-16 outline-none" role="alert" aria-live="assertive">
        <div className="relative">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg ${
            status === 'timeout'
              ? 'bg-gradient-to-br from-amber-100 to-orange-100 shadow-amber-100'
              : 'bg-gradient-to-br from-red-100 to-rose-100 shadow-red-100'
          }`}>
            {status === 'timeout' ? (
              <svg className="w-10 h-10 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg className="w-10 h-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-900">
            {status === 'timeout' ? 'Request Timed Out' : 'Payment Failed'}
          </h2>
          <p className="text-gray-500 mt-2 max-w-xs">{message}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 border border-gray-200">
            <span className="text-xs font-medium text-gray-600">
              Attempt {attempts} of {maxAttempts}
            </span>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: maxAttempts }).map((_, i) => (
              <div
                key={i}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  i < attempts ? 'bg-red-400' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </div>

        {canRetry ? (
          <div className="flex flex-col items-center gap-3 mt-2">
            <button
              onClick={onRetry}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/25 transition-all hover:shadow-xl hover:shadow-blue-500/30 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Retry Payment
            </button>
            <button
              onClick={onNewPayment}
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              Cancel and start over
            </button>
          </div>
        ) : (
          <div className="text-center space-y-4 mt-2">
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-50 border border-red-100">
              <svg className="w-4 h-4 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
              <span className="text-sm text-red-700 font-medium">Maximum attempts reached</span>
            </div>
            <p className="text-xs text-gray-500 max-w-xs mx-auto">
              Please try again later or use a different payment method.
            </p>
            <button
              onClick={onNewPayment}
              className="px-8 py-3 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 shadow-lg shadow-gray-900/20 transition-all focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              Start New Payment
            </button>
          </div>
        )}
      </div>
    );
  }

  return null;
}
