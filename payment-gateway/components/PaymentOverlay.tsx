'use client';

interface PaymentOverlayProps {
  attempts: number;
  maxAttempts: number;
}

export default function PaymentOverlay({ attempts, maxAttempts }: PaymentOverlayProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-5 p-8">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-violet-50 flex items-center justify-center">
            <div className="w-14 h-14 border-[3px] border-violet-100 border-t-violet-600 rounded-full animate-spin" />
          </div>
          <div className="absolute inset-0 w-20 h-20 rounded-full bg-violet-400/15 animate-ping" />
        </div>
        <div className="text-center mt-2">
          <p className="text-lg font-semibold text-gray-900">Processing Payment</p>
          <p className="text-sm text-gray-500 mt-1.5">Please do not close or refresh this page</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-violet-50 border border-violet-100">
          <div className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
          <span className="text-xs font-medium text-violet-700">Attempt {attempts} of {maxAttempts}</span>
        </div>
      </div>
    </div>
  );
}
