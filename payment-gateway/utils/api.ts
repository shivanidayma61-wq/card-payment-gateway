import { PaymentPayload, PaymentResponse } from '@/types';

const TIMEOUT_MS = 6000;

export async function processPayment(payload: PaymentPayload): Promise<PaymentResponse> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch('/api/pay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return {
        success: false,
        message: 'Payment service unavailable. Please try again.',
        transactionId: payload.transactionId,
      };
    }

    return await response.json();
  } catch (error: unknown) {
    clearTimeout(timeoutId);

    if (error instanceof DOMException && error.name === 'AbortError') {
      return {
        success: false,
        message: 'Payment request timed out. Please try again.',
        transactionId: payload.transactionId,
      };
    }

    return {
      success: false,
      message: 'Network error. Please check your connection and try again.',
      transactionId: payload.transactionId,
    };
  }
}
