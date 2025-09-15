import { useState, useEffect } from 'react';
import { WarrantyItem } from '../types';
import { calculateWarrantyExpiry, getDaysUntilExpiry } from '../utils/dateUtils';

// Mock data for demonstration
const mockWarrantyItems: WarrantyItem[] = [
  {
    id: '1',
    receipt_id: '1',
    user_id: 'user-123',
    item_name: 'Samsung Galaxy A54',
    item_category: 'Mobile Phone',
    purchase_price: 15999,
    warranty_months: 12,
    warranty_start_date: '2024-01-15',
    warranty_end_date: '2025-01-15',
    vendor_name: 'Flipkart',
    model_number: 'SM-A546B',
    serial_number: 'SGA54123456789',
    warranty_terms: 'Standard manufacturer warranty covering hardware defects',
    is_active: true,
    created_at: '2024-01-15T10:30:00Z',
    updated_at: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    receipt_id: '2',
    user_id: 'user-123',
    item_name: 'Dell Inspiron 15 3000',
    item_category: 'Laptop',
    purchase_price: 25000,
    warranty_months: 24,
    warranty_start_date: '2024-01-20',
    warranty_end_date: '2026-01-20',
    vendor_name: 'Amazon',
    model_number: 'INS-15-3511',
    serial_number: 'DL2024123456',
    warranty_terms: 'International warranty with on-site service',
    is_active: true,
    created_at: '2024-01-20T14:20:00Z',
    updated_at: '2024-01-20T14:20:00Z',
  },
  {
    id: '3',
    receipt_id: '3',
    user_id: 'user-123',
    item_name: 'Philips Air Purifier AC1215',
    item_category: 'Home Appliance',
    purchase_price: 8500,
    warranty_months: 18,
    warranty_start_date: '2024-01-25',
    warranty_end_date: '2025-07-25',
    vendor_name: 'Croma',
    model_number: 'AC1215/20',
    serial_number: 'PH2024789456',
    warranty_terms: 'Comprehensive warranty including filter replacement',
    is_active: true,
    created_at: '2024-01-25T16:15:00Z',
    updated_at: '2024-01-25T16:15:00Z',
  }
];

export const useWarrantyItems = () => {
  const [warrantyItems, setWarrantyItems] = useState<WarrantyItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setWarrantyItems(mockWarrantyItems);
      setLoading(false);
    }, 1000);
  }, []);

  const addWarrantyItem = (item: Omit<WarrantyItem, 'id' | 'warranty_end_date' | 'created_at' | 'updated_at'>) => {
    const warrantyEndDate = calculateWarrantyExpiry(item.warranty_start_date, item.warranty_months);
    
    const newItem: WarrantyItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      warranty_end_date: warrantyEndDate,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    
    setWarrantyItems(prev => [...prev, newItem]);
    return newItem;
  };

  const updateWarrantyItem = (id: string, updates: Partial<WarrantyItem>) => {
    setWarrantyItems(prev =>
      prev.map(item => {
        if (item.id === id) {
          const updatedItem = { ...item, ...updates, updated_at: new Date().toISOString() };
          
          // Recalculate warranty end date if warranty months or start date changed
          if (updates.warranty_months || updates.warranty_start_date) {
            updatedItem.warranty_end_date = calculateWarrantyExpiry(
              updatedItem.warranty_start_date,
              updatedItem.warranty_months
            );
          }
          
          return updatedItem;
        }
        return item;
      })
    );
  };

  const deleteWarrantyItem = (id: string) => {
    setWarrantyItems(prev => prev.filter(item => item.id !== id));
  };

  const getExpiringItems = (days: number = 30): WarrantyItem[] => {
    return warrantyItems.filter(item => {
      if (!item.is_active) return false;
      const daysUntilExpiry = getDaysUntilExpiry(item.warranty_end_date);
      return daysUntilExpiry <= days && daysUntilExpiry >= 0;
    });
  };

  return {
    warrantyItems,
    loading,
    addWarrantyItem,
    updateWarrantyItem,
    deleteWarrantyItem,
    getExpiringItems,
  };
};