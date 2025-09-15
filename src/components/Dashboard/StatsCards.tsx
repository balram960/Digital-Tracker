import React from 'react';
import { Receipt, Shield, AlertTriangle, TrendingUp } from 'lucide-react';
import { formatCurrency } from '../../utils/currency';

interface StatsCardsProps {
  totalSpent: number;
  totalReceipts: number;
  activeWarranties: number;
  expiringWarranties: number;
}

export const StatsCards: React.FC<StatsCardsProps> = ({
  totalSpent,
  totalReceipts,
  activeWarranties,
  expiringWarranties,
}) => {
  const stats = [
    {
      title: 'Total Spent',
      value: formatCurrency(totalSpent),
      icon: TrendingUp,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      change: '+12.5%',
      changeType: 'positive' as const,
    },
    {
      title: 'Total Receipts',
      value: totalReceipts.toString(),
      icon: Receipt,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      change: '+3 this month',
      changeType: 'positive' as const,
    },
    {
      title: 'Active Warranties',
      value: activeWarranties.toString(),
      icon: Shield,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      change: 'All tracked',
      changeType: 'neutral' as const,
    },
    {
      title: 'Expiring Soon',
      value: expiringWarranties.toString(),
      icon: AlertTriangle,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      change: 'Next 30 days',
      changeType: 'warning' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-6 w-6 ${stat.color.replace('bg-', 'text-')}`} />
            </div>
            <span className={`text-sm font-medium px-2 py-1 rounded-full ${
              stat.changeType === 'positive' 
                ? 'text-green-700 bg-green-100' 
                : stat.changeType === 'warning'
                ? 'text-orange-700 bg-orange-100'
                : 'text-gray-700 bg-gray-100'
            }`}>
              {stat.change}
            </span>
          </div>
          <div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.title}</h3>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};