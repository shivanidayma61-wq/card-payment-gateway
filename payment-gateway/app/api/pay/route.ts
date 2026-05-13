import { NextRequest, NextResponse } from 'next/server';

interface PaymentRequest {
  transactionId: string;
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  amount: number;
  currency: string;
}

const failureReasons = [
  'Insufficient funds',
  'Card declined by issuer',
  'Transaction limit exceeded',
  'Suspected fraud detected',
  'Card not authorized for online transactions',
];

export async function POST(request: NextRequest) {
  const body: PaymentRequest = await request.json();

  if (!body.transactionId || !body.amount || !body.cardNumber) {
    return NextResponse.json(
      { success: false, message: 'Invalid payment data', transactionId: body.transactionId },
      { status: 400 }
    );
  }

  const random = Math.random();

  if (random < 0.15) {
    await new Promise((resolve) => setTimeout(resolve, 8000));
    return NextResponse.json({
      success: false,
      message: 'Gateway timeout',
      transactionId: body.transactionId,
    });
  }

  await new Promise((resolve) => setTimeout(resolve, 1500 + Math.random() * 500));

  if (random < 0.40) {
    const reason = failureReasons[Math.floor(Math.random() * failureReasons.length)];
    return NextResponse.json({
      success: false,
      message: reason,
      transactionId: body.transactionId,
    });
  }

  return NextResponse.json({
    success: true,
    message: 'Payment processed successfully',
    transactionId: body.transactionId,
  });
}
