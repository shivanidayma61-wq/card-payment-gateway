import { useState, useCallback, useRef } from 'react';
import { Currency, FormErrors, PaymentFormData } from '@/types';
import { formatCardNumber } from '@/utils/card';
import { formatExpiryInput } from '@/utils/format';
import {
  validateCardholderName,
  validateCardNumber,
  validateExpiry,
  validateCvv,
  validateAmount,
  validateForm,
  isFormValid,
} from '@/utils/validation';

const initialForm: PaymentFormData = {
  cardholderName: '',
  cardNumber: '',
  expiryDate: '',
  cvv: '',
  amount: '',
  currency: 'INR',
};

export function usePaymentForm() {
  const [form, setForm] = useState<PaymentFormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const isSubmitting = useRef(false);

  const updateField = useCallback((field: keyof PaymentFormData, value: string) => {
    let processedValue = value;

    if (field === 'cardNumber') {
      const digits = value.replace(/\D/g, '');
      processedValue = formatCardNumber(digits);
    }

    if (field === 'expiryDate') {
      processedValue = formatExpiryInput(value);
    }

    if (field === 'cvv') {
      processedValue = value.replace(/\D/g, '').slice(0, 4);
    }

    if (field === 'amount') {
      processedValue = value.replace(/[^0-9.]/g, '');
      const parts = processedValue.split('.');
      if (parts.length > 2) {
        processedValue = parts[0] + '.' + parts.slice(1).join('');
      }
      if (parts[1]?.length > 2) {
        processedValue = parts[0] + '.' + parts[1].slice(0, 2);
      }
    }

    setForm((prev) => {
      const updated = { ...prev, [field]: processedValue };

      if (touched[field]) {
        const fieldError = getFieldError(field, processedValue, updated);
        setErrors((prevErrors) => ({ ...prevErrors, [field]: fieldError }));
      }

      return updated;
    });
  }, [touched]);

  const setCurrency = useCallback((currency: Currency) => {
    setForm((prev) => ({ ...prev, currency }));
  }, []);

  const handleBlur = useCallback((field: keyof PaymentFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setForm((current) => {
      const fieldError = getFieldError(field, current[field], current);
      setErrors((prevErrors) => ({ ...prevErrors, [field]: fieldError }));
      return current;
    });
  }, []);

  const getFormValidity = useCallback((): boolean => {
    const allErrors = validateForm(form);
    return isFormValid(allErrors);
  }, [form]);

  const submitForm = useCallback(() => {
    if (isSubmitting.current) return null;

    const allErrors = validateForm(form);
    setErrors(allErrors);
    setTouched({
      cardholderName: true,
      cardNumber: true,
      expiryDate: true,
      cvv: true,
      amount: true,
    });

    if (!isFormValid(allErrors)) return null;

    isSubmitting.current = true;
    setTimeout(() => { isSubmitting.current = false; }, 1000);

    return form;
  }, [form]);

  const resetForm = useCallback(() => {
    setForm(initialForm);
    setErrors({});
    setTouched({});
  }, []);

  return {
    form,
    errors,
    touched,
    updateField,
    setCurrency,
    handleBlur,
    getFormValidity,
    submitForm,
    resetForm,
  };
}

function getFieldError(
  field: keyof PaymentFormData,
  value: string,
  form: PaymentFormData
): string | undefined {
  switch (field) {
    case 'cardholderName':
      return validateCardholderName(value);
    case 'cardNumber':
      return validateCardNumber(value);
    case 'expiryDate':
      return validateExpiry(value);
    case 'cvv':
      return validateCvv(value, form.cardNumber);
    case 'amount':
      return validateAmount(value);
    default:
      return undefined;
  }
}
