import { useState, useEffect } from 'react';
import { Receipt } from '../types';

// Mock data for demonstration
const mockReceipts: Receipt[] = [
  {
    id: '1',
    user_id: 'user-123',
    vendor_name: 'Flipkart',
    receipt_date: '2024-01-15',
    total_amount: 15999,
    currency: 'INR',
    receipt_number: 'OD123456789',
    payment_method: 'upi',
    category: 'Electronics',
    notes: 'Samsung Galaxy smartphone with 1-year warranty',
    created_at: '2024-01-15T10:30:00Z',
    updated_at: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    user_id: 'user-123',
    vendor_name: 'Amazon',
    receipt_date: '2024-01-20',
    total_amount: 25000,
    currency: 'INR',
    receipt_number: 'AMZ-456789123',
    payment_method: 'card',
    category: 'Electronics',
    notes: 'Dell Inspiron laptop with 2-year warranty',
    created_at: '2024-01-20T14:20:00Z',
    updated_at: '2024-01-20T14:20:00Z',
  },
  {
    id: '3',
    user_id: 'user-123',
    vendor_name: 'Croma',
    receipt_date: '2024-01-25',
    total_amount: 8500,
    currency: 'INR',
    receipt_number: 'CR987654321',
    payment_method: 'card',
    category: 'Home Appliances',
    notes: 'Air purifier with 18-month warranty',
    created_at: '2024-01-25T16:15:00Z',
    updated_at: '2024-01-25T16:15:00Z',
  }
];

export const useReceipts = () => {
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setReceipts(mockReceipts);
      setLoading(false);
    }, 1000);
  }, []);

  const addReceipt = (receipt: Omit<Receipt, 'id' | 'created_at' | 'updated_at'>) => {
    const newReceipt: Receipt = {
      ...receipt,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setReceipts(prev => [...prev, newReceipt]);
    return newReceipt;
  };

  const updateReceipt = (id: string, updates: Partial<Receipt>) => {
    setReceipts(prev =>
      prev.map(receipt =>
        receipt.id === id
          ? { ...receipt, ...updates, updated_at: new Date().toISOString() }
          : receipt
      )
    );
  };

  const deleteReceipt = (id: string) => {
    setReceipts(prev => prev.filter(receipt => receipt.id !== id));
  };

  return {
    receipts,
    loading,
    addReceipt,
    updateReceipt,
    deleteReceipt,
  };
};