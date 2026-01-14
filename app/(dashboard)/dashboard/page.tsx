// 'use client';

// import { useEffect, useState } from 'react';
// import {
//   TrendingUp,
//   TrendingDown,
//   Package,
//   ShoppingCart,
//   DollarSign,
//   AlertTriangle,
// } from 'lucide-react';
// import {
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from 'recharts';

// interface DashboardData {
//   summary: {
//     totalSales: number;
//     totalDeposits: number;
//     totalExpenses: number;
//     inventoryCost: number;
//     salaryPayments: number;
//     totalRevenue: number;
//     totalCosts: number;
//     profit: number;
//     inventoryValue: number;
//     lowStockCount: number;
//   };
//   dailySales: Array<{ date: string; total: string }>;
//   topProducts: Array<{
//     name: string;
//     category: string;
//     total_quantity: string;
//     total_sales: string;
//   }>;
// }

// export default function DashboardPage() {
//   const [data, setData] = useState<DashboardData | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [dateRange, setDateRange] = useState({
//     startDate: new Date(new Date().setDate(1)).toISOString().split('T')[0],
//     endDate: new Date().toISOString().split('T')[0],
//   });

//   useEffect(() => {
//     fetchData();
//   }, [dateRange]);

//   const fetchData = async () => {
//     try {
//       const res = await fetch(
//         `/api/dashboard?startDate=${dateRange.startDate}&endDate=${dateRange.endDate}`
//       );
//       const result = await res.json();
//       setData(result);
//     } catch (error) {
//       console.error('Failed to fetch dashboard data:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading || !data) {
//     return (
//       <div className="flex items-center justify-center h-96">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }: any) => (
//     <div className="bg-white rounded-lg shadow p-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <p className="text-sm text-gray-600 mb-1">{title}</p>
//           <p className="text-2xl font-bold text-gray-900">
//             ৳{typeof value === 'number' ? value.toLocaleString() : value}
//           </p>
//           {trend && (
//             <div className={`flex items-center gap-1 mt-2 text-sm ${
//               trend === 'up' ? 'text-green-600' : 'text-red-600'
//             }`}>
//               {trend === 'up' ? (
//                 <TrendingUp className="w-4 h-4" />
//               ) : (
//                 <TrendingDown className="w-4 h-4" />
//               )}
//               <span>{trendValue}</span>
//             </div>
//           )}
//         </div>
//         <div className={`w-12 h-12 rounded-full flex items-center justify-center ${color}`}>
//           <Icon className="w-6 h-6 text-white" />
//         </div>
//       </div>
//     </div>
//   );

//   const chartData = data.dailySales.map(item => ({
//     date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
//     sales: parseFloat(item.total),
//   })).reverse();

//   const topProductsChart = data.topProducts.map(item => ({
//     name: item.name.length > 20 ? item.name.substring(0, 20) + '...' : item.name,
//     sales: parseFloat(item.total_sales),
//   }));

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
//           <p className="text-gray-600 mt-1">Overview of your business performance</p>
//         </div>
//         <div className="flex gap-3">
//           <input
//             type="date"
//             value={dateRange.startDate}
//             onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
//             className="px-4 py-2 border border-gray-300 rounded-lg"
//           />
//           <input
//             type="date"
//             value={dateRange.endDate}
//             onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
//             className="px-4 py-2 border border-gray-300 rounded-lg"
//           />
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <StatCard
//           title="Total Revenue"
//           value={data.summary.totalRevenue}
//           icon={DollarSign}
//           color="bg-blue-500"
//         />
//         <StatCard
//           title="Total Costs"
//           value={data.summary.totalCosts}
//           icon={TrendingDown}
//           color="bg-red-500"
//         />
//         <StatCard
//           title="Net Profit"
//           value={data.summary.profit}
//           icon={TrendingUp}
//           trend={data.summary.profit > 0 ? 'up' : 'down'}
//           trendValue={`${((data.summary.profit / data.summary.totalRevenue) * 100).toFixed(1)}% margin`}
//           color={data.summary.profit > 0 ? 'bg-green-500' : 'bg-red-500'}
//         />
//         <StatCard
//           title="Inventory Value"
//           value={data.summary.inventoryValue}
//           icon={Package}
//           color="bg-purple-500"
//         />
//       </div>

//       {data.summary.lowStockCount > 0 && (
//         <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center gap-3">
//           <AlertTriangle className="w-5 h-5 text-yellow-600" />
//           <div>
//             <p className="font-semibold text-yellow-800">Low Stock Alert</p>
//             <p className="text-sm text-yellow-700">
//               {data.summary.lowStockCount} products are running low on stock
//             </p>
//           </div>
//         </div>
//       )}

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="bg-white rounded-lg shadow p-6">
//           <h2 className="text-lg font-semibold text-gray-900 mb-4">Daily Sales Trend (Last 30 Days)</h2>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={chartData}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="date" />
//               <YAxis />
//               <Tooltip formatter={(value) => `৳${Number(value).toLocaleString()}`} />
//               <Legend />
//               <Line type="monotone" dataKey="sales" stroke="#0ea5e9" strokeWidth={2} name="Sales" />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>

//         <div className="bg-white rounded-lg shadow p-6">
//           <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Selling Products</h2>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={topProductsChart}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
//               <YAxis />
//               <Tooltip formatter={(value) => `৳${Number(value).toLocaleString()}`} />
//               <Legend />
//               <Bar dataKey="sales" fill="#10b981" name="Sales" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-white rounded-lg shadow p-6">
//           <div className="flex items-center justify-between mb-4">
//             <h3 className="font-semibold text-gray-900">Sales</h3>
//             <ShoppingCart className="w-5 h-5 text-blue-500" />
//           </div>
//           <p className="text-2xl font-bold text-gray-900">৳{data.summary.totalSales.toLocaleString()}</p>
//           <p className="text-sm text-gray-600 mt-1">Total from sales</p>
//         </div>

//         <div className="bg-white rounded-lg shadow p-6">
//           <div className="flex items-center justify-between mb-4">
//             <h3 className="font-semibold text-gray-900">Inventory Cost</h3>
//             <Package className="w-5 h-5 text-purple-500" />
//           </div>
//           <p className="text-2xl font-bold text-gray-900">৳{data.summary.inventoryCost.toLocaleString()}</p>
//           <p className="text-sm text-gray-600 mt-1">Stock purchases</p>
//         </div>

//         <div className="bg-white rounded-lg shadow p-6">
//           <div className="flex items-center justify-between mb-4">
//             <h3 className="font-semibold text-gray-900">Salaries</h3>
//             <DollarSign className="w-5 h-5 text-green-500" />
//           </div>
//           <p className="text-2xl font-bold text-gray-900">৳{data.summary.salaryPayments.toLocaleString()}</p>
//           <p className="text-sm text-gray-600 mt-1">Employee payments</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// 'use client'

// import { useEffect, useState } from 'react'
// import {
//   TrendingUp,
//   TrendingDown,
//   Package,
//   ShoppingCart,
//   DollarSign,
//   AlertTriangle,
//   Calendar,
//   Zap,
//   Target,
//   ArrowRight,
//   ChevronRight,
//   Layers,
//   Activity,
// } from 'lucide-react'
// import {
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   Area,
//   AreaChart,
//   Bar,
//   BarChart,
//   Cell,
// } from 'recharts'

// interface DashboardData {
//   summary: {
//     totalSales: number
//     totalDeposits: number
//     totalExpenses: number
//     inventoryCost: number
//     salaryPayments: number
//     totalRevenue: number
//     totalCosts: number
//     profit: number
//     inventoryValue: number
//     lowStockCount: number
//   }
//   dailySales: Array<{ date: string; total: string }>
//   topProducts: Array<{
//     name: string
//     category: string
//     total_quantity: string
//     total_sales: string
//   }>
// }

// export default function DashboardPage() {
//   const [data, setData] = useState<DashboardData | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [dateRange, setDateRange] = useState({
//     startDate: new Date(new Date().setDate(1)).toISOString().split('T')[0],
//     endDate: new Date().toISOString().split('T')[0],
//   })

//   useEffect(() => {
//     fetchData()
//   }, [dateRange])

//   const fetchData = async () => {
//     try {
//       const res = await fetch(
//         `/api/dashboard?startDate=${dateRange.startDate}&endDate=${dateRange.endDate}`
//       )
//       const result = await res.json()
//       setData(result)
//     } catch (error) {
//       console.error('Failed to fetch dashboard data:', error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (loading || !data) {
//     return (
//       <div className="flex flex-col items-center justify-center h-[100vh] bg-slate-50">
//         <div className="relative w-24 h-24">
//           <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
//           <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
//         </div>
//         <p className="mt-6 text-indigo-900 font-bold tracking-widest uppercase text-xs animate-pulse">
//           Syncing Financial Records...
//         </p>
//       </div>
//     )
//   }

//   const chartData = data.dailySales
//     .map((item) => ({
//       date: new Date(item.date).toLocaleDateString('en-US', {
//         month: 'short',
//         day: 'numeric',
//       }),
//       sales: parseFloat(item.total),
//     }))
//     .reverse()

//   const topProductsChart = data.topProducts.map((item) => ({
//     name:
//       item.name.length > 12 ? item.name.substring(0, 12) + '...' : item.name,
//     sales: parseFloat(item.total_sales),
//   }))

//   const profitMargin = (
//     (data.summary.profit / data.summary.totalRevenue) *
//     100
//   ).toFixed(1)

//   return (
//     <div className="min-h-screen bg-[#F1F5F9] p-4 lg:p-8 space-y-8 font-sans antialiased text-slate-900">
//       {/* HEADER SECTION */}
//       <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200/60">
//         <div className="flex items-center gap-5">
//           <div className="bg-indigo-600 p-4 rounded-3xl shadow-lg shadow-indigo-200">
//             <Activity className="w-8 h-8 text-white" />
//           </div>
//           <div>
//             <h1 className="text-3xl font-black tracking-tight text-slate-900">
//               DashBoard
//             </h1>
//             <p className="text-slate-500 font-medium flex items-center gap-2">
//               <span className="w-2 h-2 rounded-full bg-emerald-500" />
//               Real-time Business Intelligence
//             </p>
//           </div>
//         </div>

//         <div className="flex items-center gap-3 bg-slate-100 p-2 rounded-2xl">
//           <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-200">
//             <Calendar className="w-4 h-4 text-indigo-500" />
//             <input
//               type="date"
//               value={dateRange.startDate}
//               onChange={(e) =>
//                 setDateRange({ ...dateRange, startDate: e.target.value })
//               }
//               className="bg-transparent border-none text-sm font-bold focus:ring-0 cursor-pointer"
//             />
//           </div>
//           <ArrowRight className="w-4 h-4 text-slate-400" />
//           <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-200">
//             <input
//               type="date"
//               value={dateRange.endDate}
//               onChange={(e) =>
//                 setDateRange({ ...dateRange, endDate: e.target.value })
//               }
//               className="bg-transparent border-none text-sm font-bold focus:ring-0 cursor-pointer"
//             />
//           </div>
//         </div>
//       </div>

//       {/* PRIMARY STATS GRID - Designed for Large Numbers */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {/* REVENUE */}
//         <div className="bg-white p-7 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-slate-200/50 group">
//           <div className="flex justify-between items-start mb-4">
//             <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
//               <DollarSign className="w-6 h-6" />
//             </div>
//             <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
//               Cash Inflow
//             </span>
//           </div>
//           <p className="text-xs font-bold text-slate-500 uppercase">
//             Total Revenue
//           </p>
//           <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 whitespace-nowrap">
//             ৳{data.summary.totalRevenue.toLocaleString()}
//           </p>
//         </div>

//         {/* COSTS */}
//         <div className="bg-white p-7 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-slate-200/50 group">
//           <div className="flex justify-between items-start mb-4">
//             <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl group-hover:bg-rose-600 group-hover:text-white transition-colors">
//               <TrendingDown className="w-6 h-6" />
//             </div>
//             <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
//               Expenses
//             </span>
//           </div>
//           <p className="text-xs font-bold text-slate-500 uppercase">
//             Operational Costs
//           </p>
//           <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 whitespace-nowrap">
//             ৳{data.summary.totalCosts.toLocaleString()}
//           </p>
//         </div>

//         {/* PROFIT */}
//         <div className="bg-white p-7 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border-l-4 border-l-emerald-500 border-slate-200/50 group relative overflow-hidden">
//           <div className="relative z-10">
//             <div className="flex justify-between items-start mb-4">
//               <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
//                 <Target className="w-6 h-6" />
//               </div>
//               <div className="flex flex-col items-end">
//                 <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">
//                   {profitMargin}% Margin
//                 </span>
//               </div>
//             </div>
//             <p className="text-xs font-bold text-slate-500 uppercase">
//               Net Profit
//             </p>
//             <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 whitespace-nowrap">
//               ৳{data.summary.profit.toLocaleString()}
//             </p>
//           </div>
//           <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-emerald-50 rounded-full opacity-40 group-hover:scale-150 transition-transform duration-700"></div>
//         </div>

//         {/* INVENTORY */}
//         <div className="bg-white p-7 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-slate-200/50 group">
//           <div className="flex justify-between items-start mb-4">
//             <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl group-hover:bg-amber-600 group-hover:text-white transition-colors">
//               <Package className="w-6 h-6" />
//             </div>
//             <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
//               Stock Value
//             </span>
//           </div>
//           <p className="text-xs font-bold text-slate-500 uppercase">
//             Inventory Assets
//           </p>
//           <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 whitespace-nowrap">
//             ৳{data.summary.inventoryValue.toLocaleString()}
//           </p>
//         </div>
//       </div>

//       {/* ALERT SECTION */}
//       {data.summary.lowStockCount > 0 && (
//         <div className="bg-gradient-to-r from-rose-500 to-rose-600 rounded-3xl p-5 text-white flex items-center justify-between shadow-lg shadow-rose-200">
//           <div className="flex items-center gap-4">
//             <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
//               <AlertTriangle className="w-6 h-6" />
//             </div>
//             <div>
//               <p className="font-black text-lg">Critical Inventory Alert</p>
//               <p className="text-rose-100 font-medium">
//                 {data.summary.lowStockCount} items have fallen below threshold.
//                 Immediate restock recommended.
//               </p>
//             </div>
//           </div>
//           <button className="hidden md:block bg-white text-rose-600 px-6 py-3 rounded-2xl font-black text-sm hover:bg-rose-50 transition-colors">
//             Resolve Now
//           </button>
//         </div>
//       )}

//       {/* CHARTS & INSIGHTS GRID */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//         {/* REVENUE AREA CHART */}
//         <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200/60">
//           <div className="flex items-center justify-between mb-8">
//             <h2 className="text-xl font-black text-slate-800 tracking-tight">
//               Revenue Velocity
//             </h2>
//             <div className="flex gap-2">
//               <span className="w-3 h-3 rounded-full bg-indigo-500" />
//               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
//                 30-Day Flow
//               </span>
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={350}>
//             <AreaChart data={chartData}>
//               <defs>
//                 <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
//                   <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
//                 </linearGradient>
//               </defs>
//               <CartesianGrid
//                 strokeDasharray="0 0"
//                 vertical={false}
//                 stroke="#f1f5f9"
//               />
//               <XAxis
//                 dataKey="date"
//                 axisLine={false}
//                 tickLine={false}
//                 tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
//                 dy={10}
//               />
//               <YAxis
//                 axisLine={false}
//                 tickLine={false}
//                 tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
//               />
//               <Tooltip
//                 contentStyle={{
//                   borderRadius: '24px',
//                   border: 'none',
//                   boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
//                   padding: '20px',
//                 }}
//                 itemStyle={{ fontWeight: '900', color: '#4f46e5' }}
//                 cursor={{ stroke: '#6366f1', strokeWidth: 2 }}
//               />
//               <Area
//                 type="monotone"
//                 dataKey="sales"
//                 stroke="#6366f1"
//                 strokeWidth={4}
//                 fillOpacity={1}
//                 fill="url(#colorSales)"
//               />
//             </AreaChart>
//           </ResponsiveContainer>
//         </div>

//         {/* TOP PRODUCTS BAR CHART */}
//         <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200/60">
//           <div className="flex items-center justify-between mb-8">
//             <h2 className="text-xl font-black text-slate-800 tracking-tight">
//               Market Leaders
//             </h2>
//             <Layers className="text-slate-300 w-6 h-6" />
//           </div>
//           <ResponsiveContainer width="100%" height={350}>
//             <BarChart data={topProductsChart}>
//               <CartesianGrid
//                 strokeDasharray="0 0"
//                 vertical={false}
//                 stroke="#f1f5f9"
//               />
//               <XAxis
//                 dataKey="name"
//                 axisLine={false}
//                 tickLine={false}
//                 tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }}
//                 height={60}
//               />
//               <YAxis
//                 axisLine={false}
//                 tickLine={false}
//                 tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
//               />
//               <Tooltip
//                 cursor={{ fill: '#f8fafc' }}
//                 contentStyle={{
//                   borderRadius: '20px',
//                   border: 'none',
//                   boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
//                 }}
//               />
//               <Bar dataKey="sales" radius={[10, 10, 10, 10]} barSize={32}>
//                 {topProductsChart.map((entry, index) => (
//                   <Cell
//                     key={`cell-${index}`}
//                     fill={index === 0 ? '#6366f1' : '#E2E8F0'}
//                     className="hover:fill-indigo-400 transition-colors"
//                   />
//                 ))}
//               </Bar>
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       {/* SECONDARY METRICS ROW */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//         {[
//           {
//             label: 'Direct Sales',
//             value: data.summary.totalSales,
//             icon: ShoppingCart,
//             color: 'text-blue-600',
//             bg: 'bg-blue-100/50',
//           },
//           {
//             label: 'Stock Cost',
//             value: data.summary.inventoryCost,
//             icon: Package,
//             color: 'text-purple-600',
//             bg: 'bg-purple-100/50',
//           },
//           {
//             label: 'Payroll',
//             value: data.summary.salaryPayments,
//             icon: DollarSign,
//             color: 'text-emerald-600',
//             bg: 'bg-emerald-100/50',
//           },
//         ].map((item, idx) => (
//           <div
//             key={idx}
//             className="bg-white p-8 rounded-[2.5rem] border border-white/60 shadow-sm flex items-center gap-6 group hover:bg-slate-50 transition-colors"
//           >
//             <div
//               className={`p-5 ${item.bg} rounded-3xl group-hover:rotate-6 transition-transform`}
//             >
//               <item.icon className={`w-7 h-7 ${item.color}`} />
//             </div>
//             <div>
//               <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
//                 {item.label}
//               </p>
//               <p className="text-2xl font-black text-slate-900 mt-1">
//                 ৳{item.value.toLocaleString()}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* UNIQUE UI ELEMENT: PROFITABILITY GAUGE */}
//       <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-200/60 overflow-hidden relative">
//         <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
//           <div className="space-y-4 max-w-lg text-center lg:text-left">
//             <h3 className="text-2xl font-black text-slate-900 tracking-tight">
//               Cash Flow Analysis
//             </h3>
//             <p className="text-slate-500 font-medium leading-relaxed">
//               Your business is operating at a{' '}
//               <span className="text-emerald-600 font-bold">
//                 {profitMargin}% efficiency rate
//               </span>
//               . The current net profit of ৳
//               {data.summary.profit.toLocaleString()} indicates a strong liquid
//               position relative to your operational costs.
//             </p>
//             <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
//               <div className="bg-slate-100 px-4 py-2 rounded-xl text-xs font-bold text-slate-600">
//                 Stable Growth
//               </div>
//               <div className="bg-slate-100 px-4 py-2 rounded-xl text-xs font-bold text-slate-600">
//                 Healthy Margin
//               </div>
//               <div className="bg-indigo-50 px-4 py-2 rounded-xl text-xs font-bold text-indigo-600">
//                 Optimum ROI
//               </div>
//             </div>
//           </div>

//           <div className="relative flex flex-col items-center">
//             {/* Horizontal Stacked Bar for Large Numbers */}
//             <div className="w-full lg:w-[400px] h-6 bg-slate-100 rounded-full overflow-hidden flex shadow-inner">
//               <div
//                 style={{
//                   width: `${
//                     (data.summary.totalCosts / data.summary.totalRevenue) * 100
//                   }%`,
//                 }}
//                 className="h-full bg-rose-500 shadow-lg shadow-rose-200 transition-all duration-1000"
//               />
//               <div
//                 style={{ width: `${profitMargin}%` }}
//                 className="h-full bg-emerald-500 shadow-lg shadow-emerald-200 transition-all duration-1000"
//               />
//             </div>
//             <div className="flex justify-between w-full mt-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
//               <span className="flex items-center gap-2">
//                 <div className="w-2 h-2 rounded-full bg-rose-500" /> Costs (৳
//                 {data.summary.totalCosts.toLocaleString()})
//               </span>
//               <span className="flex items-center gap-2">
//                 <div className="w-2 h-2 rounded-full bg-emerald-500" /> Profit
//                 (৳{data.summary.profit.toLocaleString()})
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation' // Added for navigation
import {
  TrendingUp,
  TrendingDown,
  Package,
  ShoppingCart,
  DollarSign,
  AlertTriangle,
  Calendar,
  Zap,
  Target,
  ArrowRight,
  ChevronRight,
  Layers,
  Activity,
} from 'lucide-react'
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
} from 'recharts'

interface DashboardData {
  summary: {
    totalSales: number
    totalDeposits: number
    totalExpenses: number
    inventoryCost: number
    salaryPayments: number
    totalRevenue: number
    totalCosts: number
    profit: number
    inventoryValue: number
    lowStockCount: number
  }
  dailySales: Array<{ date: string; total: string }>
  topProducts: Array<{
    name: string
    category: string
    total_quantity: string
    total_sales: string
  }>
}

export default function DashboardPage() {
  const router = useRouter() // Initialize router for navigation
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().setDate(1)).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  })

  useEffect(() => {
    fetchData()
  }, [dateRange])

  const fetchData = async () => {
    try {
      const res = await fetch(
        `/api/dashboard?startDate=${dateRange.startDate}&endDate=${dateRange.endDate}`
      )
      const result = await res.json()
      setData(result)
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading || !data) {
    return (
      <div className="flex flex-col items-center justify-center h-[100vh] bg-slate-50">
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
        </div>
        <p className="mt-6 text-indigo-900 font-bold tracking-widest uppercase text-xs animate-pulse">
          Syncing Financial Records...
        </p>
      </div>
    )
  }

  const chartData = data.dailySales
    .map((item) => ({
      date: new Date(item.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      sales: parseFloat(item.total),
    }))
    .reverse()

  const topProductsChart = data.topProducts.map((item) => ({
    name:
      item.name.length > 12 ? item.name.substring(0, 12) + '...' : item.name,
    sales: parseFloat(item.total_sales),
  }))

  const profitMargin = (
    (data.summary.profit / data.summary.totalRevenue) *
    100
  ).toFixed(1)

  return (
    <div className="min-h-screen bg-[#F1F5F9] p-4 lg:p-8 space-y-8 font-sans antialiased text-slate-900">
      {/* HEADER SECTION */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200/60">
        <div className="flex items-center gap-5">
          <div className="bg-indigo-600 p-4 rounded-3xl shadow-lg shadow-indigo-200">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 uppercase">
              Dashboard
            </h1>
            <p className="text-slate-500 font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Real-time Business Intelligence
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-slate-100 p-2 rounded-2xl">
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-200">
            <Calendar className="w-4 h-4 text-indigo-500" />
            <input
              type="date"
              value={dateRange.startDate}
              onChange={(e) =>
                setDateRange({ ...dateRange, startDate: e.target.value })
              }
              className="bg-transparent border-none text-sm font-bold focus:ring-0 cursor-pointer"
            />
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400" />
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-200">
            <input
              type="date"
              value={dateRange.endDate}
              onChange={(e) =>
                setDateRange({ ...dateRange, endDate: e.target.value })
              }
              className="bg-transparent border-none text-sm font-bold focus:ring-0 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* STATS GRID - Designed for 8-figure numbers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* REVENUE */}
        <div className="bg-white p-7 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-slate-200/50 group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <DollarSign className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Inflow
            </span>
          </div>
          <p className="text-xs font-bold text-slate-500 uppercase">
            Total Revenue
          </p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 whitespace-nowrap">
            ৳{data.summary.totalRevenue.toLocaleString()}
          </p>
        </div>

        {/* COSTS */}
        <div className="bg-white p-7 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-slate-200/50 group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl group-hover:bg-rose-600 group-hover:text-white transition-colors">
              <TrendingDown className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Outflow
            </span>
          </div>
          <p className="text-xs font-bold text-slate-500 uppercase">
            Operational Costs
          </p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 whitespace-nowrap">
            ৳{data.summary.totalCosts.toLocaleString()}
          </p>
        </div>

        {/* PROFIT */}
        <div className="bg-white p-7 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border-l-4 border-l-emerald-500 border-slate-200/50 group relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Target className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">
                {profitMargin}% Margin
              </span>
            </div>
            <p className="text-xs font-bold text-slate-500 uppercase">
              Net Profit
            </p>
            <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 whitespace-nowrap">
              ৳{data.summary.profit.toLocaleString()}
            </p>
          </div>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-emerald-50 rounded-full opacity-40 group-hover:scale-150 transition-transform duration-700"></div>
        </div>

        {/* ASSETS */}
        <div className="bg-white p-7 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-slate-200/50 group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Package className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Assets
            </span>
          </div>
          <p className="text-xs font-bold text-slate-500 uppercase">
            Inventory Value
          </p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 whitespace-nowrap">
            ৳{data.summary.inventoryValue.toLocaleString()}
          </p>
        </div>
      </div>

      {/* ALERT SECTION - Actionable Logic */}
      {data.summary.lowStockCount > 0 && (
        <div className="bg-gradient-to-r from-rose-500 to-rose-600 rounded-[2rem] p-6 text-white flex flex-col md:flex-row items-center justify-between shadow-lg shadow-rose-200 gap-4">
          <div className="flex items-center gap-5">
            <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md animate-pulse">
              <AlertTriangle className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="font-black text-xl leading-none mb-1">
                Stock Depletion Detected
              </p>
              <p className="text-rose-100 font-medium">
                {data.summary.lowStockCount} critical items are below minimum
                levels. Restock now to maintain operations.
              </p>
            </div>
          </div>
          <button
            onClick={() => router.push('/inventory?view=low-stock')}
            className="w-full md:w-auto flex items-center justify-center gap-2 bg-white text-rose-600 px-8 py-4 rounded-2xl font-black text-sm hover:bg-rose-50 transition-all hover:scale-105 active:scale-95 shadow-xl"
          >
            Resolve Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200/60">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">
              Revenue Velocity
            </h2>
            <div className="flex gap-2 items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Growth Curve
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="0 0"
                vertical={false}
                stroke="#f1f5f9"
              />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '24px',
                  border: 'none',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                  padding: '20px',
                }}
                itemStyle={{ fontWeight: '900', color: '#4f46e5' }}
              />
              <Area
                type="monotone"
                dataKey="sales"
                stroke="#6366f1"
                strokeWidth={4}
                fillOpacity={1}
                fill="url(#colorSales)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200/60">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">
              Market Leaders
            </h2>
            <Layers className="text-slate-300 w-6 h-6" />
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={topProductsChart}>
              <CartesianGrid
                strokeDasharray="0 0"
                vertical={false}
                stroke="#f1f5f9"
              />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }}
                height={60}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
              />
              <Tooltip
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{ borderRadius: '20px', border: 'none' }}
              />
              <Bar dataKey="sales" radius={[10, 10, 10, 10]} barSize={32}>
                {topProductsChart.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={index === 0 ? '#6366f1' : '#E2E8F0'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* FOOTER STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            label: 'Sales Volume',
            value: data.summary.totalSales,
            icon: ShoppingCart,
            color: 'text-blue-600',
            bg: 'bg-blue-100/50',
          },
          {
            label: 'Asset Cost',
            value: data.summary.inventoryCost,
            icon: Package,
            color: 'text-purple-600',
            bg: 'bg-purple-100/50',
          },
          {
            label: 'Payroll',
            value: data.summary.salaryPayments,
            icon: DollarSign,
            color: 'text-emerald-600',
            bg: 'bg-emerald-100/50',
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white p-8 rounded-[2.5rem] border border-white/60 shadow-sm flex items-center gap-6 group hover:bg-slate-50 transition-all"
          >
            <div
              className={`p-5 ${item.bg} rounded-3xl group-hover:rotate-6 transition-transform`}
            >
              <item.icon className={`w-7 h-7 ${item.color}`} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                {item.label}
              </p>
              <p className="text-2xl font-black text-slate-900 mt-1">
                ৳{item.value.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CASH FLOW PROGRESS */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-200/60 overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="space-y-4 max-w-lg">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight text-center lg:text-left">
              Capital Distribution
            </h3>
            <p className="text-slate-500 font-medium leading-relaxed text-center lg:text-left">
              Current performance shows a{' '}
              <span className="text-emerald-600 font-bold">
                {profitMargin}% efficiency
              </span>
              . Net liquidity is ৳{data.summary.profit.toLocaleString()}.
            </p>
          </div>

          <div className="w-full lg:w-[450px]">
            <div className="w-full h-7 bg-slate-100 rounded-full overflow-hidden flex shadow-inner">
              <div
                style={{
                  width: `${
                    (data.summary.totalCosts / data.summary.totalRevenue) * 100
                  }%`,
                }}
                className="h-full bg-rose-500 shadow-lg shadow-rose-200 transition-all duration-1000"
              />
              <div
                style={{ width: `${profitMargin}%` }}
                className="h-full bg-emerald-500 shadow-lg shadow-emerald-200 transition-all duration-1000"
              />
            </div>
            <div className="flex justify-between w-full mt-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <span className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Costs
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />{' '}
                Profit
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
