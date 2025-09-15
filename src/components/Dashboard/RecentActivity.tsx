import React from 'react';
import { Receipt, Shield, AlertTriangle, Calendar } from 'lucide-react';
import { formatDate } from '../../utils/dateUtils';
import { formatCurrency } from '../../utils/currency';

interface ActivityItem {
  id: string;
  type: 'receipt' | 'warranty' | 'alert';
  title: string;
  subtitle: string;
  amount?: number;
  date: string;
  status?: 'active' | 'warning' | 'expired';
}

interface RecentActivityProps {
  activities: ActivityItem[];
}

export const RecentActivity: React.FC<RecentActivityProps> = ({ activities }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'receipt':
        return Receipt;
      case 'warranty':
        return Shield;
      case 'alert':
        return AlertTriangle;
      default:
        return Calendar;
    }
  };

  const getIconColor = (type: string, status?: string) => {
    if (type === 'alert') {
      return status === 'expired' ? 'text-red-500 bg-red-50' : 'text-orange-500 bg-orange-50';
    }
    switch (type) {
      case 'receipt':
        return 'text-blue-500 bg-blue-50';
      case 'warranty':
        return 'text-green-500 bg-green-50';
      default:
        return 'text-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = getIcon(activity.type);
          const iconColor = getIconColor(activity.type, activity.status);
          
          return (
            <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className={`p-2 rounded-lg ${iconColor}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {activity.title}
                </p>
                <p className="text-xs text-gray-600">{activity.subtitle}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-500">
                    {formatDate(activity.date)}
                  </span>
                  {activity.amount && (
                    <span className="text-sm font-medium text-gray-900">
                      {formatCurrency(activity.amount)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};