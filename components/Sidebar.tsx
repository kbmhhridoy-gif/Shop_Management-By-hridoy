'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  TrendingUp,
  FileText,
  Wallet,
  Receipt,
} from 'lucide-react';

interface SidebarProps {
  userRole: string;
}

export default function Sidebar({ userRole }: SidebarProps) {
  const pathname = usePathname();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'manager', 'viewer'] },
    { name: 'Inventory', href: '/inventory', icon: Package, roles: ['admin', 'manager'] },
    { name: 'Sales', href: '/sales', icon: ShoppingCart, roles: ['admin', 'manager'] },
    { name: 'Deposits', href: '/deposits', icon: Wallet, roles: ['admin', 'manager', 'viewer'] },
    { name: 'Employees', href: '/employees', icon: Users, roles: ['admin'] },
    { name: 'Salary', href: '/salary', icon: DollarSign, roles: ['admin'] },
    { name: 'Expenses', href: '/expenses', icon: Receipt, roles: ['admin'] },
    { name: 'Profit & Loss', href: '/reports/profit-loss', icon: TrendingUp, roles: ['admin', 'viewer'] },
    { name: 'Reports', href: '/reports', icon: FileText, roles: ['admin', 'viewer'] },
  ];

  const filteredNav = navigation.filter(item => item.roles.includes(userRole));

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen fixed left-0 top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold">Shop Manager</h1>
      </div>
      <nav className="px-3 space-y-1">
        {filteredNav.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center px-3 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5 mr-3" />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
