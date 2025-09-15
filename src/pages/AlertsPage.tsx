import React from 'react';
import { AlertTriangle, CheckCircle, Clock, Shield } from 'lucide-react';
import { useAlerts } from '../hooks/useAlerts';
import { formatDate } from '../utils/dateUtils';

export const AlertsPage: React.FC = () => {
  const { alerts, markAsRead, markAllAsRead, loading } = useAlerts();

  const getAlertIcon = (daysLeft: number) => {
    if (daysLeft < 0) return AlertTriangle;
    if (daysLeft <= 1) return AlertTriangle;
    if (daysLeft <= 7) return Clock;
    return Shield;
  };

  const getAlertColor = (daysLeft: number) => {
    if (daysLeft < 0) return 'text-red-600 bg-red-50 border-red-200';
    if (daysLeft <= 1) return 'text-red-600 bg-red-50 border-red-200';
    if (daysLeft <= 7) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-blue-600 bg-blue-50 border-blue-200';
  };

  const unreadAlerts = alerts.filter(alert => !alert.is_read);
  const readAlerts = alerts.filter(alert => alert.is_read);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Alerts</h1>
          <p className="text-gray-600">Stay updated on warranty expirations and important reminders</p>
        </div>
        {unreadAlerts.length > 0 && (
          <button
            onClick={markAllAsRead}
            className="flex items-center space-x-2 px-4 py-2 text-blue-600 hover:text-blue-700 transition-colors"
          >
            <CheckCircle className="h-4 w-4" />
            <span>Mark All as Read</span>
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="h-8 w-8 text-orange-600" />
            <div>
              <div className="text-2xl font-bold text-orange-700">{unreadAlerts.length}</div>
              <div className="text-sm text-orange-600">Unread Alerts</div>
            </div>
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <CheckCircle className="h-8 w-8 text-green-600" />
            <div>
              <div className="text-2xl font-bold text-green-700">{readAlerts.length}</div>
              <div className="text-sm text-green-600">Acknowledged</div>
            </div>
          </div>
        </div>
      </div>

      {/* Unread Alerts */}
      {unreadAlerts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">New Alerts</h2>
          <div className="space-y-3">
            {unreadAlerts.map((alert) => {
              const AlertIcon = getAlertIcon(alert.days_until_expiry);
              const colorClass = getAlertColor(alert.days_until_expiry);
              
              return (
                <div
                  key={alert.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => markAsRead(alert.id)}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg border ${colorClass}`}>
                      <AlertIcon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-2">{alert.message}</h3>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>{formatDate(alert.alert_date)}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
                          {alert.days_until_expiry < 0 
                            ? 'Expired' 
                            : alert.days_until_expiry === 0 
                            ? 'Today' 
                            : alert.days_until_expiry === 1 
                            ? 'Tomorrow'
                            : `${alert.days_until_expiry} days`}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Read Alerts */}
      {readAlerts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Previous Alerts</h2>
          <div className="space-y-3">
            {readAlerts.map((alert) => {
              const AlertIcon = getAlertIcon(alert.days_until_expiry);
              
              return (
                <div
                  key={alert.id}
                  className="bg-gray-50 rounded-xl border border-gray-100 p-6 opacity-75"
                >
                  <div className="flex items-start space-x-4">
                    <div className="p-3 rounded-lg bg-gray-100 border border-gray-200">
                      <AlertIcon className="h-6 w-6 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-700 mb-2">{alert.message}</h3>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{formatDate(alert.alert_date)}</span>
                        <span className="px-2 py-1 bg-gray-200 text-gray-600 rounded-full text-xs">
                          Acknowledged
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Empty State */}
      {alerts.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <CheckCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">All Clear!</h3>
          <p className="text-gray-600">
            No active alerts. We'll notify you when warranties are about to expire.
          </p>
        </div>
      )}
    </div>
  );
};