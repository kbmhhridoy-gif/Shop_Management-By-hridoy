'use client';

import Link from 'next/link';
import { FileText, TrendingUp, Package, DollarSign } from 'lucide-react';

export default function ReportsPage() {
  const reports = [
    {
      name: 'Profit & Loss',
      description: 'Monthly financial performance report',
      icon: TrendingUp,
      href: '/reports/profit-loss',
      color: 'bg-green-500',
    },
    {
      name: 'Sales Report',
      description: 'Detailed sales analysis',
      icon: DollarSign,
      href: '/reports/sales',
      color: 'bg-blue-500',
    },
    {
      name: 'Inventory Report',
      description: 'Stock levels and valuation',
      icon: Package,
      href: '/reports/inventory',
      color: 'bg-purple-500',
    },
    {
      name: 'Custom Reports',
      description: 'Generate custom reports',
      icon: FileText,
      href: '/reports/custom',
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-600 mt-1">Generate and export business reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => {
          const Icon = report.icon;
          return (
            <Link
              key={report.name}
              href={report.href}
              className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-lg ${report.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{report.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{report.description}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
