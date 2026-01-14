// 'use client'

// import { useEffect, useState } from 'react'
// import { TrendingUp, TrendingDown, Download, Calendar } from 'lucide-react'

// interface ProfitLossData {
//   month: string
//   revenue: {
//     sales: { amount: number; count: number }
//     deposits: { amount: number; count: number }
//     total: number
//   }
//   costs: {
//     inventoryPurchase: { amount: number; count: number }
//     salaries: { amount: number; count: number }
//     otherExpenses: Array<{ category: string; amount: number; count: number }>
//     otherExpensesTotal: number
//     total: number
//   }
//   profit: {
//     amount: number
//     margin: number
//   }
// }

// export default function ProfitLossPage() {
//   const [data, setData] = useState<ProfitLossData | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [month, setMonth] = useState(new Date().toISOString().slice(0, 7))

//   useEffect(() => {
//     fetchData()
//   }, [month])

//   const fetchData = async () => {
//     try {
//       const res = await fetch(`/api/reports/profit-loss?month=${month}`)
//       const result = await res.json()
//       setData(result)
//     } catch (error) {
//       console.error('Failed to fetch profit/loss data:', error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const exportToPDF = () => {
//     // This would use jsPDF to generate PDF
//     alert('PDF export functionality - to be implemented with jsPDF library')
//   }

//   const exportToExcel = () => {
//     // This would use xlsx to generate Excel
//     alert('Excel export functionality - to be implemented with xlsx library')
//   }

//   if (loading || !data) {
//     return (
//       <div className="flex items-center justify-center h-96">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading report...</p>
//         </div>
//       </div>
//     )
//   }

//   const isProfit = data.profit.amount > 0

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">
//             Profit & Loss Statement
//           </h1>
//           <p className="text-gray-600 mt-1">
//             Financial performance for{' '}
//             {new Date(month).toLocaleDateString('en-US', {
//               month: 'long',
//               year: 'numeric',
//             })}
//           </p>
//         </div>
//         <div className="flex gap-3">
//           <input
//             type="month"
//             value={month}
//             onChange={(e) => setMonth(e.target.value)}
//             className="px-4 py-2 border border-gray-300 rounded-lg"
//           />
//           <button
//             onClick={exportToPDF}
//             className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
//           >
//             <Download className="w-5 h-5" />
//             PDF
//           </button>
//           <button
//             onClick={exportToExcel}
//             className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
//           >
//             <Download className="w-5 h-5" />
//             Excel
//           </button>
//         </div>
//       </div>

//       <div
//         className={`rounded-lg p-6 ${
//           isProfit
//             ? 'bg-green-50 border border-green-200'
//             : 'bg-red-50 border border-red-200'
//         }`}
//       >
//         <div className="flex items-center justify-between">
//           <div>
//             <p className="text-sm font-medium text-gray-600">
//               Net Profit / Loss
//             </p>
//             <p
//               className={`text-4xl font-bold mt-2 ${
//                 isProfit ? 'text-green-700' : 'text-red-700'
//               }`}
//             >
//               ৳{Math.abs(data.profit.amount).toLocaleString()}
//             </p>
//             <p
//               className={`text-sm mt-2 ${
//                 isProfit ? 'text-green-600' : 'text-red-600'
//               }`}
//             >
//               {data.profit.margin.toFixed(2)}% profit margin
//             </p>
//           </div>
//           <div
//             className={`w-16 h-16 rounded-full flex items-center justify-center ${
//               isProfit ? 'bg-green-200' : 'bg-red-200'
//             }`}
//           >
//             {isProfit ? (
//               <TrendingUp className="w-8 h-8 text-green-700" />
//             ) : (
//               <TrendingDown className="w-8 h-8 text-red-700" />
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Revenue Section */}
//         <div className="bg-white rounded-lg shadow">
//           <div className="p-6 border-b">
//             <h2 className="text-xl font-bold text-gray-900">Revenue</h2>
//           </div>
//           <div className="p-6 space-y-4">
//             <div className="flex justify-between items-center">
//               <div>
//                 <p className="text-sm text-gray-600">Sales Revenue</p>
//                 <p className="text-xs text-gray-500">
//                   {data.revenue.sales.count} transactions
//                 </p>
//               </div>
//               <p className="text-lg font-semibold text-gray-900">
//                 ৳{data.revenue.sales.amount.toLocaleString()}
//               </p>
//             </div>
//             <div className="flex justify-between items-center">
//               <div>
//                 <p className="text-sm text-gray-600">Deposits</p>
//                 <p className="text-xs text-gray-500">
//                   {data.revenue.deposits.count} deposits
//                 </p>
//               </div>
//               <p className="text-lg font-semibold text-gray-900">
//                 ৳{data.revenue.deposits.amount.toLocaleString()}
//               </p>
//             </div>
//             <div className="pt-4 border-t">
//               <div className="flex justify-between items-center">
//                 <p className="font-bold text-gray-900">Total Revenue</p>
//                 <p className="text-xl font-bold text-green-600">
//                   ৳{data.revenue.total.toLocaleString()}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Costs Section */}
//         <div className="bg-white rounded-lg shadow">
//           <div className="p-6 border-b">
//             <h2 className="text-xl font-bold text-gray-900">
//               Costs & Expenses
//             </h2>
//           </div>
//           <div className="p-6 space-y-4">
//             <div className="flex justify-between items-center">
//               <div>
//                 <p className="text-sm text-gray-600">Inventory Purchases</p>
//                 <p className="text-xs text-gray-500">
//                   {data.costs.inventoryPurchase.count} transactions
//                 </p>
//               </div>
//               <p className="text-lg font-semibold text-gray-900">
//                 ৳{data.costs.inventoryPurchase.amount.toLocaleString()}
//               </p>
//             </div>
//             <div className="flex justify-between items-center">
//               <div>
//                 <p className="text-sm text-gray-600">Salaries</p>
//                 <p className="text-xs text-gray-500">
//                   {data.costs.salaries.count} payments
//                 </p>
//               </div>
//               <p className="text-lg font-semibold text-gray-900">
//                 ৳{data.costs.salaries.amount.toLocaleString()}
//               </p>
//             </div>
//             <div className="flex justify-between items-center">
//               <div>
//                 <p className="text-sm text-gray-600">Other Expenses</p>
//                 <p className="text-xs text-gray-500">
//                   {data.costs.otherExpenses.reduce(
//                     (sum, exp) => sum + exp.count,
//                     0
//                   )}{' '}
//                   expenses
//                 </p>
//               </div>
//               <p className="text-lg font-semibold text-gray-900">
//                 ৳{data.costs.otherExpensesTotal.toLocaleString()}
//               </p>
//             </div>
//             <div className="pt-4 border-t">
//               <div className="flex justify-between items-center">
//                 <p className="font-bold text-gray-900">Total Costs</p>
//                 <p className="text-xl font-bold text-red-600">
//                   ৳{data.costs.total.toLocaleString()}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Expense Breakdown */}
//       {data.costs.otherExpenses.length > 0 && (
//         <div className="bg-white rounded-lg shadow">
//           <div className="p-6 border-b">
//             <h2 className="text-xl font-bold text-gray-900">
//               Expense Breakdown
//             </h2>
//           </div>
//           <div className="p-6">
//             <div className="space-y-3">
//               {data.costs.otherExpenses.map((expense, index) => (
//                 <div
//                   key={index}
//                   className="flex justify-between items-center py-2 border-b last:border-0"
//                 >
//                   <div>
//                     <p className="font-medium text-gray-900 capitalize">
//                       {expense.category}
//                     </p>
//                     <p className="text-xs text-gray-500">
//                       {expense.count} transactions
//                     </p>
//                   </div>
//                   <p className="text-lg font-semibold text-gray-900">
//                     ৳{expense.amount.toLocaleString()}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Summary */}
//       <div className="bg-white rounded-lg shadow p-6">
//         <h2 className="text-xl font-bold text-gray-900 mb-4">
//           Financial Summary
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <div>
//             <p className="text-sm text-gray-600 mb-1">Total Income</p>
//             <p className="text-2xl font-bold text-green-600">
//               ৳{data.revenue.total.toLocaleString()}
//             </p>
//           </div>
//           <div>
//             <p className="text-sm text-gray-600 mb-1">Total Expenses</p>
//             <p className="text-2xl font-bold text-red-600">
//               ৳{data.costs.total.toLocaleString()}
//             </p>
//           </div>
//           <div>
//             <p className="text-sm text-gray-600 mb-1">
//               Net {isProfit ? 'Profit' : 'Loss'}
//             </p>
//             <p
//               className={`text-2xl font-bold ${
//                 isProfit ? 'text-green-600' : 'text-red-600'
//               }`}
//             >
//               ৳{Math.abs(data.profit.amount).toLocaleString()}
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

'use client'

import { useEffect, useState, useCallback } from 'react'
import {
  TrendingUp,
  TrendingDown,
  Download,
  Calendar,
  Loader2,
} from 'lucide-react'
import toast from 'react-hot-toast'

// Import Export Libraries
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'

interface ProfitLossData {
  month: string
  revenue: {
    sales: { amount: number; count: number }
    deposits: { amount: number; count: number }
    total: number
  }
  costs: {
    inventoryPurchase: { amount: number; count: number }
    salaries: { amount: number; count: number }
    otherExpenses: Array<{ category: string; amount: number; count: number }>
    otherExpensesTotal: number
    total: number
  }
  profit: {
    amount: number
    margin: number
  }
}

export default function ProfitLossPage() {
  const [data, setData] = useState<ProfitLossData | null>(null)
  const [loading, setLoading] = useState(true)
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7))

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/reports/profit-loss?month=${month}`)
      const result = await res.json()
      setData(result)
    } catch (error) {
      console.error('Failed to fetch profit/loss data:', error)
      toast.error('Failed to load report data')
    } finally {
      setLoading(false)
    }
  }, [month])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // --- FULL PDF EXPORT LOGIC ---
  const exportToPDF = () => {
    if (!data) return
    const doc = new jsPDF()
    const titleMonth = new Date(month).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    })

    // Header
    doc.setFontSize(18)
    doc.text('Profit & Loss Statement', 14, 20)
    doc.setFontSize(11)
    doc.setTextColor(100)
    doc.text(`Period: ${titleMonth}`, 14, 28)
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 34)

    // Table Data
    autoTable(doc, {
      startY: 45,
      head: [['Category', 'Description', 'Amount (TK)']],
      body: [
        ['REVENUE', '', ''],
        ['', 'Sales Revenue', data.revenue.sales.amount.toLocaleString()],
        ['', 'Deposits', data.revenue.deposits.amount.toLocaleString()],
        [
          { content: 'Total Revenue', styles: { fontStyle: 'bold' } },
          '',
          data.revenue.total.toLocaleString(),
        ],
        ['', '', ''],
        ['COSTS & EXPENSES', '', ''],
        [
          '',
          'Inventory Purchases',
          data.costs.inventoryPurchase.amount.toLocaleString(),
        ],
        ['', 'Salaries', data.costs.salaries.amount.toLocaleString()],
        ['', 'Other Expenses', data.costs.otherExpensesTotal.toLocaleString()],
        [
          { content: 'Total Costs', styles: { fontStyle: 'bold' } },
          '',
          data.costs.total.toLocaleString(),
        ],
        ['', '', ''],
        [
          {
            content: 'NET PROFIT / LOSS',
            styles: { fontStyle: 'bold', fillColor: [240, 240, 240] },
          },
          '',
          data.profit.amount.toLocaleString(),
        ],
      ],
      theme: 'striped',
      headStyles: { fillColor: [31, 41, 55] },
    })

    doc.save(`Profit_Loss_${month}.pdf`)
    toast.success('PDF Downloaded')
  }

  // --- FULL EXCEL EXPORT LOGIC ---
  const exportToExcel = () => {
    if (!data) return

    // Prepare rows for Excel
    const rows = [
      ['Profit & Loss Statement'],
      [
        'Month',
        new Date(month).toLocaleDateString('en-US', {
          month: 'long',
          year: 'numeric',
        }),
      ],
      [],
      ['Category', 'Transaction Count', 'Amount (TK)'],
      ['REVENUE'],
      ['Sales Revenue', data.revenue.sales.count, data.revenue.sales.amount],
      ['Deposits', data.revenue.deposits.count, data.revenue.deposits.amount],
      ['Total Revenue', '', data.revenue.total],
      [],
      ['COSTS & EXPENSES'],
      [
        'Inventory Purchase',
        data.costs.inventoryPurchase.count,
        data.costs.inventoryPurchase.amount,
      ],
      ['Salaries', data.costs.salaries.count, data.costs.salaries.amount],
      ['Other Expenses (Total)', '', data.costs.otherExpensesTotal],
      ...data.costs.otherExpenses.map((exp) => [
        `- ${exp.category}`,
        exp.count,
        exp.amount,
      ]),
      ['Total Costs', '', data.costs.total],
      [],
      ['SUMMARY'],
      ['Net Profit/Loss', '', data.profit.amount],
      ['Margin %', '', `${data.profit.margin.toFixed(2)}%`],
    ]

    const worksheet = XLSX.utils.aoa_to_sheet(rows)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Profit_Loss')

    // Export
    XLSX.writeFile(workbook, `Profit_Loss_${month}.xlsx`)
    toast.success('Excel Exported')
  }

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <Loader2 className="animate-spin h-12 w-12 text-blue-600 mx-auto" />
          <p className="mt-4 text-gray-600">Loading report...</p>
        </div>
      </div>
    )
  }

  const isProfit = data.profit.amount > 0

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Profit & Loss Statement
          </h1>
          <p className="text-gray-600 mt-1">
            Financial performance for{' '}
            {new Date(month + '-01').toLocaleDateString('en-US', {
              month: 'long',
              year: 'numeric',
            })}
          </p>
        </div>
        <div className="flex gap-3">
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={exportToPDF}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <Download className="w-5 h-5" /> PDF
          </button>
          <button
            onClick={exportToExcel}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="w-5 h-5" /> Excel
          </button>
        </div>
      </div>

      {/* Hero Stats Section */}
      <div
        className={`rounded-lg p-6 border ${
          isProfit ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">
              Net Profit / Loss
            </p>
            <p
              className={`text-4xl font-bold mt-2 ${
                isProfit ? 'text-green-700' : 'text-red-700'
              }`}
            >
              ৳{Math.abs(data.profit.amount).toLocaleString()}
            </p>
            <p
              className={`text-sm mt-2 ${
                isProfit ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {data.profit.margin.toFixed(2)}% profit margin
            </p>
          </div>
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center ${
              isProfit ? 'bg-green-200' : 'bg-red-200'
            }`}
          >
            {isProfit ? (
              <TrendingUp className="w-8 h-8 text-green-700" />
            ) : (
              <TrendingDown className="w-8 h-8 text-red-700" />
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Revenue Section */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-900">Revenue</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Sales Revenue</p>
                <p className="text-xs text-gray-500">
                  {data.revenue.sales.count} transactions
                </p>
              </div>
              <p className="text-lg font-semibold text-gray-900">
                ৳{data.revenue.sales.amount.toLocaleString()}
              </p>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Deposits</p>
                <p className="text-xs text-gray-500">
                  {data.revenue.deposits.count} deposits
                </p>
              </div>
              <p className="text-lg font-semibold text-gray-900">
                ৳{data.revenue.deposits.amount.toLocaleString()}
              </p>
            </div>
            <div className="pt-4 border-t flex justify-between items-center">
              <p className="font-bold text-gray-900">Total Revenue</p>
              <p className="text-xl font-bold text-green-600">
                ৳{data.revenue.total.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Costs Section */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-900">
              Costs & Expenses
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Inventory Purchases</p>
                <p className="text-xs text-gray-500">
                  {data.costs.inventoryPurchase.count} transactions
                </p>
              </div>
              <p className="text-lg font-semibold text-gray-900">
                ৳{data.costs.inventoryPurchase.amount.toLocaleString()}
              </p>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Salaries</p>
                <p className="text-xs text-gray-500">
                  {data.costs.salaries.count} payments
                </p>
              </div>
              <p className="text-lg font-semibold text-gray-900">
                ৳{data.costs.salaries.amount.toLocaleString()}
              </p>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Other Expenses</p>
                <p className="text-xs text-gray-500">
                  {data.costs.otherExpenses.reduce(
                    (sum, exp) => sum + exp.count,
                    0
                  )}{' '}
                  items
                </p>
              </div>
              <p className="text-lg font-semibold text-gray-900">
                ৳{data.costs.otherExpensesTotal.toLocaleString()}
              </p>
            </div>
            <div className="pt-4 border-t flex justify-between items-center">
              <p className="font-bold text-gray-900">Total Costs</p>
              <p className="text-xl font-bold text-red-600">
                ৳{data.costs.total.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Expense Breakdown */}
      {data.costs.otherExpenses.length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-900">
              Expense Breakdown
            </h2>
          </div>
          <div className="p-6 space-y-3">
            {data.costs.otherExpenses.map((expense, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-2 border-b last:border-0"
              >
                <div>
                  <p className="font-medium text-gray-900 capitalize">
                    {expense.category}
                  </p>
                  <p className="text-xs text-gray-500">{expense.count} items</p>
                </div>
                <p className="text-lg font-semibold text-gray-900">
                  ৳{expense.amount.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Summary Cards */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Financial Summary
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Total Income</p>
            <p className="text-2xl font-bold text-green-600">
              ৳{data.revenue.total.toLocaleString()}
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Total Expenses</p>
            <p className="text-2xl font-bold text-red-600">
              ৳{data.costs.total.toLocaleString()}
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">
              Net {isProfit ? 'Profit' : 'Loss'}
            </p>
            <p
              className={`text-2xl font-bold ${
                isProfit ? 'text-green-600' : 'text-red-600'
              }`}
            >
              ৳{Math.abs(data.profit.amount).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
