import { CardType } from '@/types';

export function detectCardType(number: string): CardType {
  const cleaned = number.replace(/\s/g, '');

  if (/^4/.test(cleaned)) return 'visa';
  if (/^5[1-5]/.test(cleaned) || /^2[2-7]/.test(cleaned)) return 'mastercard';
  if (/^3[47]/.test(cleaned)) return 'amex';

  return 'unknown';
}

export function formatCardNumber(value: string): string {
  const cleaned = value.replace(/\D/g, '');
  const cardType = detectCardType(cleaned);

  if (cardType === 'amex') {
    const part1 = cleaned.slice(0, 4);
    const part2 = cleaned.slice(4, 10);
    const part3 = cleaned.slice(10, 15);
    return [part1, part2, part3].filter(Boolean).join(' ');
  }

  const groups = cleaned.match(/.{1,4}/g);
  return groups ? groups.join(' ') : cleaned;
}

export function getMaxCardLength(cardType: CardType): number {
  return cardType === 'amex' ? 15 : 16;
}

export function getCvvLength(cardType: CardType): number {
  return cardType === 'amex' ? 4 : 3;
}

export function maskCardNumber(number: string): string {
  const cleaned = number.replace(/\s/g, '');
  if (cleaned.length <= 4) return cleaned;

  const lastFour = cleaned.slice(-4);
  const masked = cleaned.slice(0, -4).replace(/\d/g, '•');

  const combined = masked + lastFour;
  const cardType = detectCardType(cleaned);

  if (cardType === 'amex') {
    return combined.slice(0, 4) + ' ' + combined.slice(4, 10) + ' ' + combined.slice(10);
  }

  const groups = combined.match(/.{1,4}/g);
  return groups ? groups.join(' ') : combined;
}
