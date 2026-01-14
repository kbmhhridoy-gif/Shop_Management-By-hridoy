// 'use client'

// import Link from 'next/link'
// import { usePathname } from 'next/navigation'
// import {
//   LayoutDashboard,
//   Package,
//   ShoppingCart,
//   Users,
//   DollarSign,
//   TrendingUp,
//   FileText,
//   Wallet,
//   Receipt,
// } from 'lucide-react'

// interface SidebarProps {
//   userRole: string
// }

// export default function Sidebar({ userRole }: SidebarProps) {
//   const pathname = usePathname()

//   const navigation = [
//     {
//       name: 'Dashboard',
//       href: '/dashboard',
//       icon: LayoutDashboard,
//       roles: ['admin', 'manager', 'viewer'],
//     },
//     {
//       name: 'Inventory',
//       href: '/inventory',
//       icon: Package,
//       roles: ['admin', 'manager'],
//     },
//     {
//       name: 'Sales',
//       href: '/sales',
//       icon: ShoppingCart,
//       roles: ['admin', 'manager'],
//     },
//     {
//       name: 'Deposits',
//       href: '/deposits',
//       icon: Wallet,
//       roles: ['admin', 'manager', 'viewer'],
//     },
//     { name: 'Employees', href: '/employees', icon: Users, roles: ['admin'] },
//     { name: 'Salary', href: '/salary', icon: DollarSign, roles: ['admin'] },
//     { name: 'Expenses', href: '/expenses', icon: Receipt, roles: ['admin'] },
//     {
//       name: 'Profit & Loss',
//       href: '/reports/profit-loss',
//       icon: TrendingUp,
//       roles: ['admin', 'viewer'],
//     },
//     {
//       name: 'Reports',
//       href: '/reports',
//       icon: FileText,
//       roles: ['admin', 'viewer'],
//     },
//   ]

//   const filteredNav = navigation.filter((item) => item.roles.includes(userRole))

//   return (
//     <div className="w-64 bg-gray-900 text-white min-h-screen fixed left-0 top-0">
//       <div className="p-6">
//         <h1 className="text-2xl font-bold">Shop Manager</h1>
//       </div>
//       <nav className="px-3 space-y-1">
//         {filteredNav.map((item) => {
//           const isActive =
//             pathname === item.href || pathname.startsWith(item.href + '/')
//           const Icon = item.icon

//           return (
//             <Link
//               key={item.name}
//               href={item.href}
//               className={`flex items-center px-3 py-3 rounded-lg transition-colors ${
//                 isActive
//                   ? 'bg-primary-600 text-white'
//                   : 'text-gray-300 hover:bg-gray-800 hover:text-white'
//               }`}
//             >
//               <Icon className="w-5 h-5 mr-3" />
//               {item.name}
//             </Link>
//           )
//         })}
//       </nav>
//     </div>
//   )
// }

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react' // Added for theme state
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
  Store,
  ChevronRight,
  LogOut,
  Settings,
  Sun,
  Moon,
} from 'lucide-react'

interface SidebarProps {
  userRole: string
}

export default function Sidebar({ userRole }: SidebarProps) {
  const pathname = usePathname()
  const [isDarkMode, setIsDarkMode] = useState(true) // Default to dark as per your UI

  // Function to toggle theme
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    // If using a theme library, you would call setTheme() here
    // document.documentElement.classList.toggle('dark')
  }

  const navigation = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      roles: ['admin', 'manager', 'viewer'],
    },
    {
      name: 'Inventory Management',
      href: '/inventory',
      icon: Package,
      roles: ['admin', 'manager'],
    },
    {
      name: 'Sales Management',
      href: '/sales',
      icon: ShoppingCart,
      roles: ['admin', 'manager'],
    },
    {
      name: 'Deposits',
      href: '/deposits',
      icon: Wallet,
      roles: ['admin', 'manager', 'viewer'],
    },
    {
      name: 'Staff Management',
      href: '/employees',
      icon: Users,
      roles: ['admin'],
    },
    {
      name: 'Salary Management',
      href: '/salary',
      icon: DollarSign,
      roles: ['admin'],
    },
    { name: 'Expenses', href: '/expenses', icon: Receipt, roles: ['admin'] },
    {
      name: 'Profit & Loss Statement',
      href: '/reports/profit-loss',
      icon: TrendingUp,
      roles: ['admin', 'viewer'],
    },
    {
      name: 'Reports',
      href: '/reports',
      icon: FileText,
      roles: ['admin', 'viewer'],
    },
  ]

  const filteredNav = navigation.filter((item) => item.roles.includes(userRole))

  return (
    <aside
      className={`w-64 min-h-screen fixed left-0 top-0 flex flex-col border-r transition-colors duration-300 z-50 
      ${
        isDarkMode
          ? 'bg-[#020617] text-white border-slate-800/50 shadow-[20px_0_50px_rgba(0,0,0,0.3)]'
          : 'bg-white text-slate-900 border-slate-200 shadow-[20px_0_50px_rgba(0,0,0,0.05)]'
      }`}
    >
      {/* BRAND LOGO */}
      <div className="p-8">
        <Link
          href="/home"
          className="flex items-center gap-3 group transition-all duration-500 ease-out"
        >
          <div className="bg-gradient-to-tr from-indigo-600 to-violet-500 p-2.5 rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.4)] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
            <Store className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span
              className={`text-xl font-black tracking-tighter leading-none transition-colors ${
                isDarkMode
                  ? 'group-hover:text-indigo-400'
                  : 'group-hover:text-indigo-600'
              }`}
            >
              SHOP<span className="text-indigo-500">MANAGER</span>
            </span>
            <span className="text-[10px] font-bold text-slate-500 tracking-[0.2em] uppercase mt-1">
              Cream & Crust
            </span>
          </div>
        </Link>
      </div>

      {/* NAVIGATION SECTION */}
      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar pt-2">
        <div className="px-4 mb-4 flex items-center justify-between">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600">
            Operations
          </p>
          <div
            className={`h-px flex-1 ml-4 opacity-30 ${
              isDarkMode ? 'bg-slate-800' : 'bg-slate-200'
            }`}
          ></div>
        </div>

        {filteredNav.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + '/')
          const Icon = item.icon

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`group relative flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300 ${
                isActive
                  ? 'bg-indigo-600/10 text-indigo-500 border border-indigo-500/20 shadow-[0_0_20px_rgba(99,102,241,0.1)]'
                  : isDarkMode
                  ? 'text-slate-400 hover:bg-slate-800/40 hover:text-white'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center z-10 min-w-0">
                <div
                  className={`p-1.5 rounded-lg mr-3 transition-colors shrink-0 ${
                    isActive
                      ? 'bg-indigo-500 text-white'
                      : isDarkMode
                      ? 'bg-slate-800 text-slate-500'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className={`text-sm font-semibold tracking-tight transition-all truncate ${
                    isActive ? 'translate-x-1' : ''
                  }`}
                >
                  {item.name}
                </span>
              </div>
              {isActive && (
                <div className="absolute right-3 w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-[0_0_12px_#6366f1]" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* USER PROFILE SECTION */}
      <div className="p-4 mt-auto">
        <div
          className={`border rounded-[2rem] p-4 backdrop-blur-md transition-all ${
            isDarkMode
              ? 'bg-slate-900/50 border-slate-800/50'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="relative shrink-0">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-black text-white shadow-lg border-2 border-slate-800 uppercase">
                {userRole.charAt(0)}
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-900 rounded-full"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p
                className={`text-sm font-bold truncate capitalize ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                {userRole}
              </p>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                  Online Now
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {/* THEME TOGGLE / SETTINGS BUTTON */}
            <button
              onClick={toggleTheme}
              className={`flex items-center justify-center gap-2 p-2.5 rounded-xl transition-colors border ${
                isDarkMode
                  ? 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white hover:bg-slate-700'
                  : 'bg-white border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100'
              }`}
              title={
                isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'
              }
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* <button className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500 transition-all group text-rose-500 hover:text-white border border-rose-500/20">
              <LogOut className="w-4 h-4" />
            </button> */}
          </div>
        </div>
      </div>
    </aside>
  )
}
