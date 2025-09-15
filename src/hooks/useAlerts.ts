import { useState, useEffect } from 'react';
import { Alert } from '../types';
import { getDaysUntilExpiry } from '../utils/dateUtils';
import { useWarrantyItems } from './useWarrantyItems';

export const useAlerts = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const { warrantyItems } = useWarrantyItems();

  useEffect(() => {
    // Generate alerts based on warranty items
    const generateAlerts = () => {
      const newAlerts: Alert[] = [];
      
      warrantyItems.forEach(item => {
        const daysUntilExpiry = getDaysUntilExpiry(item.warranty_end_date);
        
        // Create alerts for items expiring in 30, 7, or 1 day(s)
        if (daysUntilExpiry === 30) {
          newAlerts.push({
            id: `alert-${item.id}-30`,
            user_id: item.user_id,
            warranty_item_id: item.id,
            alert_type: 'expiry',
            alert_date: new Date().toISOString(),
            message: `Warranty for ${item.item_name} expires in 30 days`,
            is_read: false,
            days_until_expiry: 30,
            created_at: new Date().toISOString(),
          });
        } else if (daysUntilExpiry === 7) {
          newAlerts.push({
            id: `alert-${item.id}-7`,
            user_id: item.user_id,
            warranty_item_id: item.id,
            alert_type: 'expiry',
            alert_date: new Date().toISOString(),
            message: `Warranty for ${item.item_name} expires in 7 days`,
            is_read: false,
            days_until_expiry: 7,
            created_at: new Date().toISOString(),
          });
        } else if (daysUntilExpiry === 1) {
          newAlerts.push({
            id: `alert-${item.id}-1`,
            user_id: item.user_id,
            warranty_item_id: item.id,
            alert_type: 'expiry',
            alert_date: new Date().toISOString(),
            message: `Warranty for ${item.item_name} expires tomorrow!`,
            is_read: false,
            days_until_expiry: 1,
            created_at: new Date().toISOString(),
          });
        } else if (daysUntilExpiry <= 0) {
          newAlerts.push({
            id: `alert-${item.id}-expired`,
            user_id: item.user_id,
            warranty_item_id: item.id,
            alert_type: 'expiry',
            alert_date: new Date().toISOString(),
            message: `Warranty for ${item.item_name} has expired`,
            is_read: false,
            days_until_expiry: daysUntilExpiry,
            created_at: new Date().toISOString(),
          });
        }
      });

      setAlerts(newAlerts);
      setLoading(false);
    };

    if (warrantyItems.length > 0) {
      generateAlerts();
    } else {
      setLoading(false);
    }
  }, [warrantyItems]);

  const markAsRead = (alertId: string) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === alertId ? { ...alert, is_read: true } : alert
      )
    );
  };

  const markAllAsRead = () => {
    setAlerts(prev => prev.map(alert => ({ ...alert, is_read: true })));
  };

  const getUnreadCount = (): number => {
    return alerts.filter(alert => !alert.is_read).length;
  };

  return {
    alerts,
    loading,
    markAsRead,
    markAllAsRead,
    getUnreadCount,
  };
};