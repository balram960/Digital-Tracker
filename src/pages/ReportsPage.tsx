import React, { useState } from 'react';
import { Download, Printer, FileText, Calendar } from 'lucide-react';
import { useReceipts } from '../hooks/useReceipts';
import { useWarrantyItems } from '../hooks/useWarrantyItems';
import { formatCurrency } from '../utils/currency';
import { formatDate } from '../utils/dateUtils';

export const ReportsPage: React.FC = () => {
  const { receipts } = useReceipts();
  const { warrantyItems } = useWarrantyItems();
  const [reportType, setReportType] = useState('summary');
  const [dateRange, setDateRange] = useState('all');

  const generateSummaryReport = () => {
    const totalSpent = receipts.reduce((sum, receipt) => sum + receipt.total_amount, 0);
    const totalReceipts = receipts.length;
    const totalWarranties = warrantyItems.length;
    const activeWarranties = warrantyItems.filter(item => item.is_active).length;
    
    return {
      totalSpent,
      totalReceipts,
      totalWarranties,
      activeWarranties,
      avgReceiptAmount: totalReceipts > 0 ? totalSpent / totalReceipts : 0,
    };
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    let csvContent = '';
    let filename = '';

    if (reportType === 'receipts') {
      csvContent = 'Vendor,Date,Amount,Category,Payment Method,Receipt Number,Notes\n';
      receipts.forEach(receipt => {
        csvContent += `"${receipt.vendor_name}","${receipt.receipt_date}","${receipt.total_amount}","${receipt.category}","${receipt.payment_method}","${receipt.receipt_number || ''}","${receipt.notes || ''}"\n`;
      });
      filename = 'receipts_report.csv';
    } else if (reportType === 'warranties') {
      csvContent = 'Item Name,Vendor,Category,Purchase Price,Purchase Date,Warranty End Date,Status\n';
      warrantyItems.forEach(item => {
        const status = item.is_active ? 'Active' : 'Inactive';
        csvContent += `"${item.item_name}","${item.vendor_name}","${item.item_category}","${item.purchase_price}","${item.warranty_start_date}","${item.warranty_end_date}","${status}"\n`;
      });
      filename = 'warranties_report.csv';
    }

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const summaryData = generateSummaryReport();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Reports</h1>
          <p className="text-gray-600">Generate and export detailed reports of your data</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handlePrint}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Printer className="h-4 w-4" />
            <span>Print</span>
          </button>
          <button
            onClick={handleExportCSV}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Report Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="report-type" className="block text-sm font-medium text-gray-700 mb-2">
              Report Type
            </label>
            <select
              id="report-type"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="summary">Summary Report</option>
              <option value="receipts">Receipts Report</option>
              <option value="warranties">Warranties Report</option>
              <option value="analytics">Analytics Report</option>
            </select>
          </div>
          <div>
            <label htmlFor="date-range" className="block text-sm font-medium text-gray-700 mb-2">
              Date Range
            </label>
            <select
              id="date-range"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Time</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Report Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 print:shadow-none print:border-0">
        {/* Report Header */}
        <div className="text-center mb-8 pb-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {reportType === 'summary' && 'Summary Report'}
            {reportType === 'receipts' && 'Receipts Report'}
            {reportType === 'warranties' && 'Warranties Report'}
            {reportType === 'analytics' && 'Analytics Report'}
          </h2>
          <p className="text-gray-600">
            Generated on {formatDate(new Date().toISOString())} • 
            Period: {dateRange === 'all' ? 'All Time' : dateRange}
          </p>
        </div>

        {/* Summary Report */}
        {reportType === 'summary' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {formatCurrency(summaryData.totalSpent)}
                </div>
                <div className="text-sm text-gray-600">Total Spent</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {summaryData.totalReceipts}
                </div>
                <div className="text-sm text-gray-600">Total Receipts</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {summaryData.activeWarranties}
                </div>
                <div className="text-sm text-gray-600">Active Warranties</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">
                  {formatCurrency(summaryData.avgReceiptAmount)}
                </div>
                <div className="text-sm text-gray-600">Avg. Receipt</div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Receipts</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left font-medium text-gray-600">Vendor</th>
                      <th className="px-4 py-2 text-left font-medium text-gray-600">Date</th>
                      <th className="px-4 py-2 text-left font-medium text-gray-600">Amount</th>
                      <th className="px-4 py-2 text-left font-medium text-gray-600">Category</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {receipts.slice(0, 10).map((receipt) => (
                      <tr key={receipt.id}>
                        <td className="px-4 py-2 font-medium text-gray-900">{receipt.vendor_name}</td>
                        <td className="px-4 py-2 text-gray-600">{formatDate(receipt.receipt_date)}</td>
                        <td className="px-4 py-2 font-medium text-gray-900">{formatCurrency(receipt.total_amount)}</td>
                        <td className="px-4 py-2 text-gray-600">{receipt.category}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Receipts Report */}
        {reportType === 'receipts' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left font-medium text-gray-600">Vendor</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600">Date</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600">Amount</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600">Category</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600">Payment</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600">Receipt #</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {receipts.map((receipt) => (
                  <tr key={receipt.id}>
                    <td className="px-4 py-2 font-medium text-gray-900">{receipt.vendor_name}</td>
                    <td className="px-4 py-2 text-gray-600">{formatDate(receipt.receipt_date)}</td>
                    <td className="px-4 py-2 font-medium text-gray-900">{formatCurrency(receipt.total_amount)}</td>
                    <td className="px-4 py-2 text-gray-600">{receipt.category}</td>
                    <td className="px-4 py-2 text-gray-600">{receipt.payment_method.toUpperCase()}</td>
                    <td className="px-4 py-2 text-gray-600">{receipt.receipt_number || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Warranties Report */}
        {reportType === 'warranties' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left font-medium text-gray-600">Item</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600">Vendor</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600">Category</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600">Price</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600">Purchase Date</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600">Warranty Ends</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {warrantyItems.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-2 font-medium text-gray-900">{item.item_name}</td>
                    <td className="px-4 py-2 text-gray-600">{item.vendor_name}</td>
                    <td className="px-4 py-2 text-gray-600">{item.item_category}</td>
                    <td className="px-4 py-2 font-medium text-gray-900">{formatCurrency(item.purchase_price)}</td>
                    <td className="px-4 py-2 text-gray-600">{formatDate(item.warranty_start_date)}</td>
                    <td className="px-4 py-2 text-gray-600">{formatDate(item.warranty_end_date)}</td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {item.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};