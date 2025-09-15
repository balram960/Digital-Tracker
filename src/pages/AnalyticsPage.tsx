import React from 'react';
import { TrendingUp, PieChart, BarChart3, Calendar } from 'lucide-react';
import { useReceipts } from '../hooks/useReceipts';
import { useWarrantyItems } from '../hooks/useWarrantyItems';
import { formatCurrency } from '../utils/currency';

export const AnalyticsPage: React.FC = () => {
  const { receipts } = useReceipts();
  const { warrantyItems } = useWarrantyItems();

  // Calculate analytics data
  const totalSpent = receipts.reduce((sum, receipt) => sum + receipt.total_amount, 0);
  const avgReceiptAmount = receipts.length > 0 ? totalSpent / receipts.length : 0;
  
  const categoryData = receipts.reduce((acc, receipt) => {
    acc[receipt.category] = (acc[receipt.category] || 0) + receipt.total_amount;
    return acc;
  }, {} as Record<string, number>);

  const vendorData = receipts.reduce((acc, receipt) => {
    acc[receipt.vendor_name] = (acc[receipt.vendor_name] || 0) + receipt.total_amount;
    return acc;
  }, {} as Record<string, number>);

  const monthlyData = receipts.reduce((acc, receipt) => {
    const month = new Date(receipt.receipt_date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
    acc[month] = (acc[month] || 0) + receipt.total_amount;
    return acc;
  }, {} as Record<string, number>);

  const topCategories = Object.entries(categoryData)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const topVendors = Object.entries(vendorData)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const recentMonths = Object.entries(monthlyData)
    .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
    .slice(-6);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Analytics</h1>
        <p className="text-gray-600">Insights into your spending patterns and warranty management</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Spent</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalSpent)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-green-50 rounded-lg">
              <BarChart3 className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg. Receipt</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(avgReceiptAmount)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-purple-50 rounded-lg">
              <PieChart className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Categories</p>
              <p className="text-2xl font-bold text-gray-900">{Object.keys(categoryData).length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-orange-50 rounded-lg">
              <Calendar className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(recentMonths[recentMonths.length - 1]?.[1] || 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Categories */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Categories</h3>
          <div className="space-y-4">
            {topCategories.map(([category, amount], index) => {
              const percentage = (amount / totalSpent) * 100;
              return (
                <div key={category} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <span className="font-medium text-gray-900">{category}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">{formatCurrency(amount)}</div>
                    <div className="text-sm text-gray-500">{percentage.toFixed(1)}%</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Vendors */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Vendors</h3>
          <div className="space-y-4">
            {topVendors.map(([vendor, amount], index) => {
              const percentage = (amount / totalSpent) * 100;
              return (
                <div key={vendor} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 text-green-600 rounded-lg flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <span className="font-medium text-gray-900">{vendor}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">{formatCurrency(amount)}</div>
                    <div className="text-sm text-gray-500">{percentage.toFixed(1)}%</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Monthly Spending Trend */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Monthly Spending Trend</h3>
        <div className="space-y-4">
          {recentMonths.map(([month, amount]) => {
            const maxAmount = Math.max(...recentMonths.map(([, amt]) => amt));
            const percentage = maxAmount > 0 ? (amount / maxAmount) * 100 : 0;
            
            return (
              <div key={month} className="flex items-center space-x-4">
                <div className="w-20 text-sm text-gray-600 font-medium">{month}</div>
                <div className="flex-1">
                  <div className="bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
                <div className="w-24 text-right text-sm font-semibold text-gray-900">
                  {formatCurrency(amount)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Warranty Insights */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Warranty Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{warrantyItems.length}</div>
            <div className="text-sm text-gray-600">Total Items Tracked</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {formatCurrency(warrantyItems.reduce((sum, item) => sum + item.purchase_price, 0))}
            </div>
            <div className="text-sm text-gray-600">Total Value Protected</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">
              {warrantyItems.filter(item => item.is_active).length}
            </div>
            <div className="text-sm text-gray-600">Active Warranties</div>
          </div>
        </div>
      </div>
    </div>
  );
};