import React from 'react';
import { Shield, Calendar, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { WarrantyItem } from '../../types';
import { formatDate, getDaysUntilExpiry, isWarrantyExpired } from '../../utils/dateUtils';
import { formatCurrency } from '../../utils/currency';

interface WarrantyCardProps {
  item: WarrantyItem;
  onClick?: () => void;
}

export const WarrantyCard: React.FC<WarrantyCardProps> = ({ item, onClick }) => {
  const daysUntilExpiry = getDaysUntilExpiry(item.warranty_end_date);
  const expired = isWarrantyExpired(item.warranty_end_date);
  
  const getStatusColor = () => {
    if (expired) return 'text-red-600 bg-red-50 border-red-200';
    if (daysUntilExpiry <= 7) return 'text-orange-600 bg-orange-50 border-orange-200';
    if (daysUntilExpiry <= 30) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-green-600 bg-green-50 border-green-200';
  };

  const getStatusIcon = () => {
    if (expired) return XCircle;
    if (daysUntilExpiry <= 7) return AlertTriangle;
    return CheckCircle;
  };

  const getStatusText = () => {
    if (expired) return 'Expired';
    if (daysUntilExpiry === 0) return 'Expires Today';
    if (daysUntilExpiry === 1) return 'Expires Tomorrow';
    if (daysUntilExpiry <= 7) return `${daysUntilExpiry} days left`;
    if (daysUntilExpiry <= 30) return `${daysUntilExpiry} days left`;
    return `${daysUntilExpiry} days left`;
  };

  const StatusIcon = getStatusIcon();

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-50 p-3 rounded-lg">
            <Shield className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">{item.item_name}</h3>
            <p className="text-sm text-gray-600">{item.vendor_name}</p>
          </div>
        </div>
        <div className={`flex items-center space-x-1 px-3 py-1 rounded-full border ${getStatusColor()}`}>
          <StatusIcon className="h-4 w-4" />
          <span className="text-sm font-medium">{getStatusText()}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Category</p>
          <p className="text-sm font-medium text-gray-900">{item.item_category}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Purchase Price</p>
          <p className="text-sm font-medium text-gray-900">{formatCurrency(item.purchase_price)}</p>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-gray-600">
            <Calendar className="h-4 w-4" />
            <span>Purchased: {formatDate(item.warranty_start_date)}</span>
          </div>
          <div className="text-gray-600">
            <span>Expires: {formatDate(item.warranty_end_date)}</span>
          </div>
        </div>
        
        {item.model_number && (
          <div className="mt-2">
            <p className="text-xs text-gray-500">Model: {item.model_number}</p>
          </div>
        )}
      </div>
    </div>
  );
};