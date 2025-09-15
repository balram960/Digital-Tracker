import { format, parseISO, differenceInDays, addMonths, isBefore, startOfMonth, endOfMonth } from 'date-fns';

export const formatDate = (date: string | Date, formatStr: string = 'MMM dd, yyyy'): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr);
};

export const calculateWarrantyExpiry = (purchaseDate: string, warrantyMonths: number): string => {
  const purchase = parseISO(purchaseDate);
  const expiry = addMonths(purchase, warrantyMonths);
  return expiry.toISOString();
};

export const getDaysUntilExpiry = (expiryDate: string): number => {
  const expiry = parseISO(expiryDate);
  const today = new Date();
  return differenceInDays(expiry, today);
};

export const isWarrantyExpired = (expiryDate: string): boolean => {
  const expiry = parseISO(expiryDate);
  const today = new Date();
  return isBefore(expiry, today);
};

export const getMonthDateRange = (year: number, month: number) => {
  const start = startOfMonth(new Date(year, month, 1));
  const end = endOfMonth(new Date(year, month, 1));
  return { start, end };
};