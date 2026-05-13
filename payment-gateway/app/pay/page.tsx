'use client';

import { useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { PaymentFormData, PaymentPayload, Transaction } from '@/types';
import { usePaymentStore } from '@/store/payment';
import { processPayment } from '@/utils/api';
import PaymentForm from '@/components/PaymentForm';
import PaymentOverlay from '@/components/PaymentOverlay';
import StatusScreen from '@/components/StatusScreen';
import TransactionHistory from '@/components/TransactionHistory';
import TransactionDetail from '@/components/TransactionDetail';

export default function PayPage() {
  const status = usePaymentStore((s) => s.status);
  const resultMessage = usePaymentStore((s) => s.resultMessage);
  const attempts = usePaymentStore((s) => s.attempts);
  const maxAttempts = usePaymentStore((s) => s.maxAttempts);
  const transactions = usePaymentStore((s) => s.transactions);
  const selectedTransaction = usePaymentStore((s) => s.selectedTransaction);

  const lastFormData = useRef<PaymentFormData | null>(null);

  useEffect(() => {
    usePaymentStore.getState().loadTransactions();
  }, []);

  const handlePayment = useCallback(async (formData: PaymentFormData) => {
    lastFormData.current = formData;

    const state = usePaymentStore.getState();
    const transactionId = state.currentTransactionId || crypto.randomUUID();

    if (!state.currentTransactionId) {
      usePaymentStore.setState({ currentTransactionId: transactionId, attempts: 0 });
    }

    const attempt = usePaymentStore.getState().attempts + 1;
    usePaymentStore.setState({ attempts: attempt, status: 'processing' });

    const payload: PaymentPayload = {
      transactionId,
      cardholderName: formData.cardholderName,
      cardNumber: formData.cardNumber.replace(/\s/g, ''),
      expiryDate: formData.expiryDate,
      cvv: formData.cvv,
      amount: parseFloat(formData.amount),
      currency: formData.currency,
    };

    const response = await processPayment(payload);

    const isTimeout = response.message.toLowerCase().includes('timed out');
    const finalStatus = response.success ? 'success' : isTimeout ? 'timeout' : 'failed';

    usePaymentStore.setState({
      status: finalStatus,
      resultMessage: response.message,
    });

    const cardDigits = formData.cardNumber.replace(/\s/g, '');
    const transaction: Transaction = {
      id: transactionId,
      amount: parseFloat(formData.amount),
      currency: formData.currency,
      status: finalStatus,
      message: response.message,
      cardholderName: formData.cardholderName,
      cardLastFour: cardDigits.slice(-4),
      timestamp: Date.now(),
      attempts: attempt,
    };

    const currentTransactions = usePaymentStore.getState().transactions;
    const existing = currentTransactions.find((t) => t.id === transactionId);

    if (existing) {
      usePaymentStore.getState().updateTransaction(transactionId, {
        status: finalStatus,
        message: response.message,
        attempts: attempt,
        timestamp: Date.now(),
      });
    } else {
      usePaymentStore.getState().addTransaction(transaction);
    }
  }, []);

  const handleSubmit = useCallback((formData: PaymentFormData) => {
    usePaymentStore.setState({ currentTransactionId: null, attempts: 0 });
    handlePayment(formData);
  }, [handlePayment]);

  const handleRetry = useCallback(() => {
    if (lastFormData.current) {
      handlePayment(lastFormData.current);
    }
  }, [handlePayment]);

  const handleNewPayment = useCallback(() => {
    usePaymentStore.getState().reset();
    lastFormData.current = null;
  }, []);

  const handleSelectTransaction = useCallback((tx: Transaction) => {
    usePaymentStore.getState().selectTransaction(tx);
  }, []);

  const handleCloseDetail = useCallback(() => {
    usePaymentStore.getState().selectTransaction(null);
  }, []);

  const showResult = status === 'success' || status === 'failed' || status === 'timeout';

  return (
    <main className="min-h-screen bg-[#f5f0ff]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-violet-300/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-72 h-72 bg-blue-200/25 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-pink-200/20 rounded-full blur-3xl" />
      </div>

      {status === 'processing' && (
        <PaymentOverlay attempts={attempts} maxAttempts={maxAttempts} />
      )}

      <div className="relative max-w-6xl mx-auto px-4 py-6 sm:py-10">
        <header className="mb-10">
          <div className="flex items-center justify-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                </svg>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                PayFlow
              </h1>
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl shadow-violet-900/5 border border-gray-100 p-6 sm:p-8">
              {showResult ? (
                <StatusScreen
                  status={status}
                  message={resultMessage}
                  attempts={attempts}
                  maxAttempts={maxAttempts}
                  onRetry={handleRetry}
                  onNewPayment={handleNewPayment}
                />
              ) : (
                <PaymentForm onSubmit={handleSubmit} disabled={status === 'processing'} />
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl shadow-violet-900/5 border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-gray-900">History</h2>
                {transactions.length > 0 && (
                  <span className="text-xs font-medium text-violet-700 bg-violet-100 px-2.5 py-1 rounded-full">
                    {transactions.length} {transactions.length === 1 ? 'txn' : 'txns'}
                  </span>
                )}
              </div>
              <TransactionHistory
                transactions={transactions}
                onSelect={handleSelectTransaction}
              />
            </div>
          </div>
        </div>

        <footer className="mt-10 text-center">
          <p className="text-xs text-gray-400">
            Simulated payment gateway for demonstration purposes.
          </p>
        </footer>
      </div>

      {selectedTransaction && (
        <TransactionDetail
          transaction={selectedTransaction}
          onClose={handleCloseDetail}
        />
      )}
    </main>
  );
}
