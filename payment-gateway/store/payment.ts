import { create } from 'zustand';
import { PaymentStatus, Transaction } from '@/types';

interface PaymentState {
  status: PaymentStatus;
  currentTransactionId: string | null;
  attempts: number;
  maxAttempts: number;
  resultMessage: string;
  transactions: Transaction[];
  selectedTransaction: Transaction | null;

  setStatus: (status: PaymentStatus) => void;
  startNewPayment: () => void;
  incrementAttempt: () => void;
  setResultMessage: (message: string) => void;
  addTransaction: (transaction: Transaction) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  selectTransaction: (transaction: Transaction | null) => void;
  loadTransactions: () => void;
  reset: () => void;
}

function getStoredTransactions(): Transaction[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem('payment_transactions');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function persistTransactions(transactions: Transaction[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('payment_transactions', JSON.stringify(transactions));
  } catch {
    // storage full or unavailable
  }
}

export const usePaymentStore = create<PaymentState>((set, get) => ({
  status: 'idle',
  currentTransactionId: null,
  attempts: 0,
  maxAttempts: 3,
  resultMessage: '',
  transactions: [],
  selectedTransaction: null,

  setStatus: (status) => set({ status }),

  startNewPayment: () => {
    const transactionId = crypto.randomUUID();
    set({ currentTransactionId: transactionId, attempts: 0, status: 'idle', resultMessage: '' });
    return transactionId;
  },

  incrementAttempt: () => set((state) => ({ attempts: state.attempts + 1 })),

  setResultMessage: (message) => set({ resultMessage: message }),

  addTransaction: (transaction) => {
    const updated = [transaction, ...get().transactions];
    persistTransactions(updated);
    set({ transactions: updated });
  },

  updateTransaction: (id, updates) => {
    const updated = get().transactions.map((t) =>
      t.id === id ? { ...t, ...updates } : t
    );
    persistTransactions(updated);
    set({ transactions: updated });
  },

  selectTransaction: (transaction) => set({ selectedTransaction: transaction }),

  loadTransactions: () => {
    const transactions = getStoredTransactions();
    set({ transactions });
  },

  reset: () => set({
    status: 'idle',
    currentTransactionId: null,
    attempts: 0,
    resultMessage: '',
  }),
}));
