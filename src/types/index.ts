export interface User {
  id: string;
  email: string;
  name: string;
  created_at: string;
}

export interface Receipt {
  id: string;
  user_id: string;
  vendor_name: string;
  receipt_date: string;
  total_amount: number;
  currency: string;
  receipt_image_url?: string;
  receipt_number?: string;
  payment_method: 'cash' | 'card' | 'upi' | 'online';
  category: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface WarrantyItem {
  id: string;
  receipt_id: string;
  user_id: string;
  item_name: string;
  item_category: string;
  purchase_price: number;
  warranty_months: number;
  warranty_start_date: string;
  warranty_end_date: string;
  vendor_name: string;
  model_number?: string;
  serial_number?: string;
  warranty_terms?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Alert {
  id: string;
  user_id: string;
  warranty_item_id: string;
  alert_type: 'expiry' | 'maintenance';
  alert_date: string;
  message: string;
  is_read: boolean;
  days_until_expiry: number;
  created_at: string;
}

export interface MonthlySpending {
  month: string;
  total_amount: number;
  receipt_count: number;
  warranty_items_added: number;
  top_categories: Array<{
    category: string;
    amount: number;
    percentage: number;
  }>;
}

export interface InsightData {
  totalSpent: number;
  totalReceipts: number;
  activeWarranties: number;
  expiringWarranties: number;
  monthlyData: MonthlySpending[];
  topVendors: Array<{
    vendor: string;
    amount: number;
    count: number;
  }>;
  categoryBreakdown: Array<{
    category: string;
    amount: number;
    percentage: number;
  }>;
}