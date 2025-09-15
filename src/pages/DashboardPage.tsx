import React from 'react';
import { StatsCards } from '../components/Dashboard/StatsCards';
import { RecentActivity } from '../components/Dashboard/RecentActivity';
import { useReceipts } from '../hooks/useReceipts';
import { useWarrantyItems } from '../hooks/useWarrantyItems';

export const DashboardPage: React.FC = () => {
  const { receipts } = useReceipts();
  const { warrantyItems, getExpiringItems } = useWarrantyItems();

  // Calculate stats
  const totalSpent = receipts.reduce((sum, receipt) => sum + receipt.total_amount, 0);
  const totalReceipts = receipts.length;
  const activeWarranties = warrantyItems.filter(item => item.is_active).length;
  const expiringWarranties = getExpiringItems(30).length;

  // Mock recent activity data
  const recentActivities = [
    {
      id: '1',
      type: 'receipt' as const,
      title: 'New receipt added',
      subtitle: 'Samsung Galaxy A54 - Flipkart',
      amount: 15999,
      date: '2024-01-15',
    },
    {
      id: '2',
      type: 'warranty' as const,
      title: 'Warranty registered',
      subtitle: 'Dell Inspiron laptop - 24 months',
      date: '2024-01-20',
      status: 'active' as const,
    },
    {
      id: '3',
      type: 'alert' as const,
      title: 'Warranty expiring soon',
      subtitle: 'Air Purifier warranty ends in 30 days',
      date: '2024-01-25',
      status: 'warning' as const,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Overview of your receipts, warranties, and alerts</p>
      </div>

      <StatsCards
        totalSpent={totalSpent}
        totalReceipts={totalReceipts}
        activeWarranties={activeWarranties}
        expiringWarranties={expiringWarranties}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentActivity activities={recentActivities} />
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Add New Receipt</div>
              <div className="text-sm text-gray-600">Upload and track a new purchase</div>
            </button>
            <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Register Warranty</div>
              <div className="text-sm text-gray-600">Add warranty information for an item</div>
            </button>
            <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">View Alerts</div>
              <div className="text-sm text-gray-600">Check expiring warranties and reminders</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};