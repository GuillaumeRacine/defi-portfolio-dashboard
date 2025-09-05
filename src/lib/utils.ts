import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatPercentage = (value: number, decimals = 2) => {
  return `${value.toFixed(decimals)}%`;
};

export const formatTokenAmount = (amount: string | number, decimals?: number) => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  if (decimals) {
    const adjusted = num / Math.pow(10, decimals);
    return adjusted.toFixed(4);
  }
  
  return num.toLocaleString();
};