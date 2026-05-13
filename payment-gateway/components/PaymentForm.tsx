'use client';

import { useCallback } from 'react';
import { PaymentFormData } from '@/types';
import { usePaymentForm } from '@/hooks/usePaymentForm';
import { detectCardType, getCvvLength } from '@/utils/card';
import CardInput from './CardInput';
import CardPreview from './CardPreview';
import CurrencySelector from './CurrencySelector';

interface PaymentFormProps {
  onSubmit: (form: PaymentFormData) => void;
  disabled?: boolean;
}

export default function PaymentForm({ onSubmit, disabled }: PaymentFormProps) {
  const {
    form,
    errors,
    touched,
    updateField,
    setCurrency,
    handleBlur,
    getFormValidity,
    submitForm,
    resetForm,
  } = usePaymentForm();

  const cardType = detectCardType(form.cardNumber.replace(/\s/g, ''));
  const cvvLength = getCvvLength(cardType);
  const maxCardDisplay = cardType === 'amex' ? 17 : 19;

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const data = submitForm();
    if (data) {
      onSubmit(data);
      resetForm();
    }
  }, [submitForm, onSubmit, resetForm]);

  const isValid = getFormValidity();

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="flex justify-center">
        <CardPreview form={form} />
      </div>

      <div className="space-y-4">
        <CardInput
          label="Cardholder Name"
          value={form.cardholderName}
          error={errors.cardholderName}
          touched={touched.cardholderName}
          placeholder="John Doe"
          maxLength={25}
          autoComplete="cc-name"
          onChange={(v) => updateField('cardholderName', v)}
          onBlur={() => handleBlur('cardholderName')}
        />

        <CardInput
          label="Card Number"
          value={form.cardNumber}
          error={errors.cardNumber}
          touched={touched.cardNumber}
          placeholder="4242 4242 4242 4242"
          maxLength={maxCardDisplay}
          inputMode="numeric"
          autoComplete="cc-number"
          onChange={(v) => updateField('cardNumber', v)}
          onBlur={() => handleBlur('cardNumber')}
        />

        <div className="grid grid-cols-2 gap-4">
          <CardInput
            label="Expiry Date"
            value={form.expiryDate}
            error={errors.expiryDate}
            touched={touched.expiryDate}
            placeholder="MM/YY"
            maxLength={5}
            inputMode="numeric"
            autoComplete="cc-exp"
            onChange={(v) => updateField('expiryDate', v)}
            onBlur={() => handleBlur('expiryDate')}
          />

          <CardInput
            label="CVV"
            value={form.cvv}
            error={errors.cvv}
            touched={touched.cvv}
            placeholder={cvvLength === 4 ? '••••' : '•••'}
            maxLength={cvvLength}
            inputMode="numeric"
            autoComplete="cc-csc"
            onChange={(v) => updateField('cvv', v)}
            onBlur={() => handleBlur('cvv')}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1.5">Amount</label>
          <div className="flex gap-3 items-start">
            <CurrencySelector value={form.currency} onChange={setCurrency} />
            <div className="flex-1">
              <input
                type="text"
                value={form.amount}
                placeholder="0.00"
                inputMode="decimal"
                onChange={(e) => updateField('amount', e.target.value)}
                onBlur={() => handleBlur('amount')}
                aria-invalid={touched.amount && errors.amount ? 'true' : undefined}
                aria-describedby={touched.amount && errors.amount ? 'amount-error' : undefined}
                className={`w-full px-3.5 py-2.5 rounded-lg border text-sm transition-all outline-none focus:ring-2 ${
                  touched.amount && errors.amount
                    ? 'border-red-300 bg-red-50/30 focus:ring-red-500/20 focus:border-red-400'
                    : 'border-gray-200 bg-gray-50/50 hover:border-gray-300 focus:border-blue-400 focus:ring-blue-500/20 focus:bg-white'
                }`}
              />
              {touched.amount && errors.amount && (
                <p id="amount-error" className="text-xs text-red-600 font-medium mt-1.5" role="alert">
                  {errors.amount}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={!isValid || disabled}
        className="w-full py-3.5 px-4 rounded-xl text-white font-semibold text-sm transition-all bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 disabled:from-gray-300 disabled:to-gray-300 disabled:shadow-none disabled:cursor-not-allowed disabled:text-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
      >
        <span className="flex items-center justify-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Pay Securely
        </span>
      </button>
    </form>
  );
}
