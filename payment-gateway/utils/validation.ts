import { CardType, FormErrors, PaymentFormData } from '@/types';
import { detectCardType, getCvvLength, getMaxCardLength } from './card';

export function validateCardholderName(name: string): string | undefined {
  if (!name.trim()) return 'Cardholder name is required';
  if (name.trim().length < 2) return 'Name must be at least 2 characters';
  if (name.trim().length > 25) return 'Name must be at most 25 characters';
  if (!/^[a-zA-Z\s.'-]+$/.test(name.trim())) return 'Name contains invalid characters';
  return undefined;
}

export function validateCardNumber(number: string): string | undefined {
  const cleaned = number.replace(/\s/g, '');
  if (!cleaned) return 'Card number is required';
  if (!/^\d+$/.test(cleaned)) return 'Card number must contain only digits';

  const cardType = detectCardType(cleaned);
  const maxLen = getMaxCardLength(cardType);

  if (cleaned.length < maxLen) return `Card number must be ${maxLen} digits`;
  if (cleaned.length > maxLen) return `Card number must be ${maxLen} digits`;

  if (!luhnCheck(cleaned)) return 'Invalid card number';

  return undefined;
}

export function validateExpiry(expiry: string): string | undefined {
  if (!expiry) return 'Expiry date is required';
  if (!/^\d{2}\/\d{2}$/.test(expiry)) return 'Use MM/YY format';

  const [monthStr, yearStr] = expiry.split('/');
  const month = parseInt(monthStr, 10);
  const year = parseInt(yearStr, 10) + 2000;

  if (month < 1 || month > 12) return 'Invalid month';

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    return 'Card has expired';
  }

  return undefined;
}

export function validateCvv(cvv: string, cardNumber: string): string | undefined {
  if (!cvv) return 'CVV is required';
  if (!/^\d+$/.test(cvv)) return 'CVV must contain only digits';

  const cardType = detectCardType(cardNumber.replace(/\s/g, ''));
  const expectedLength = getCvvLength(cardType);

  if (cvv.length !== expectedLength) {
    return `CVV must be ${expectedLength} digits`;
  }

  return undefined;
}

export function validateAmount(amount: string): string | undefined {
  if (!amount) return 'Amount is required';

  const num = parseFloat(amount);
  if (isNaN(num)) return 'Enter a valid amount';
  if (num <= 0) return 'Amount must be greater than zero';
  if (num > 1000000) return 'Amount exceeds maximum limit';

  return undefined;
}

export function validateForm(form: PaymentFormData): FormErrors {
  return {
    cardholderName: validateCardholderName(form.cardholderName),
    cardNumber: validateCardNumber(form.cardNumber),
    expiryDate: validateExpiry(form.expiryDate),
    cvv: validateCvv(form.cvv, form.cardNumber),
    amount: validateAmount(form.amount),
  };
}

export function isFormValid(errors: FormErrors): boolean {
  return Object.values(errors).every((e) => e === undefined);
}

function luhnCheck(number: string): boolean {
  let sum = 0;
  let alternate = false;

  for (let i = number.length - 1; i >= 0; i--) {
    let n = parseInt(number[i], 10);

    if (alternate) {
      n *= 2;
      if (n > 9) n -= 9;
    }

    sum += n;
    alternate = !alternate;
  }

  return sum % 10 === 0;
}
