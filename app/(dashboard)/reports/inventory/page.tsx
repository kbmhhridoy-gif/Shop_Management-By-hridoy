// 'use client'

// import { useEffect, useState } from 'react'
// import { Download, Package, AlertCircle, TrendingUp } from 'lucide-react'
// import jsPDF from 'jspdf'
// import autoTable from 'jspdf-autotable'
// import * as XLSX from 'xlsx'

// interface InventoryReportData {
//   summary: {
//     totalProducts: number
//     totalStockQuantity: number
//     totalValuation: number
//     potentialRevenue: number
//     potentialProfit: number
//     lowStockCount: number
//   }
//   byCategory: Array<{
//     category: string
//     productCount: number
//     totalStock: number
//     valuation: number
//   }>
//   lowStock: Array<{
//     id: number
//     name: string
//     category: string
//     stockQuantity: number
//     lowStockThreshold: number
//     purchasePrice: number
//     sellingPrice: number
//     valuation: number
//   }>
//   outOfStock: Array<{
//     id: number
//     name: string
//     category: string
//     purchasePrice: number
//     sellingPrice: number
//   }>
//   topValued: Array<{
//     id: number
//     name: string
//     category: string
//     stockQuantity: number
//     purchasePrice: number
//     sellingPrice: number
//     valuation: number
//     potentialRevenue: number
//   }>
//   movements: Array<{
//     type: string
//     transactionCount: number
//     totalQuantity: number
//     totalValue: number
//   }>
// }

// export default function InventoryReportPage() {
//   const [data, setData] = useState<InventoryReportData | null>(null)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     fetchData()
//   }, [])

//   const fetchData = async () => {
//     try {
//       setLoading(true)
//       const res = await fetch('/api/reports/inventory')
//       const result = await res.json()
//       setData(result)
//     } catch (error) {
//       console.error('Failed to fetch inventory report:', error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const exportToPDF = () => {
//     if (!data) return

//     const doc = new jsPDF()

//     // Title
//     doc.setFontSize(20)
//     doc.text('Inventory Report', 14, 20)
//     doc.setFontSize(12)
//     doc.setTextColor(100, 100, 100)
//     doc.text(`Generated on ${new Date().toLocaleDateString()}`, 14, 30)
//     doc.setTextColor(0, 0, 0)

//     let yPos = 45

//     // Summary Section
//     doc.setFontSize(14)
//     doc.text('SUMMARY', 14, yPos)
//     yPos += 10

//     const summaryData = [
//       ['Total Products', data.summary.totalProducts.toString()],
//       ['Total Stock Quantity', data.summary.totalStockQuantity.toString()],
//       ['Total Valuation', `৳${data.summary.totalValuation.toLocaleString()}`],
//       [
//         'Potential Revenue',
//         `৳${data.summary.potentialRevenue.toLocaleString()}`,
//       ],
//       ['Potential Profit', `৳${data.summary.potentialProfit.toLocaleString()}`],
//       ['Low Stock Items', data.summary.lowStockCount.toString()],
//     ]

//     autoTable(doc, {
//       startY: yPos,
//       head: [['Metric', 'Value']],
//       body: summaryData,
//       theme: 'striped',
//       headStyles: { fillColor: [59, 130, 246], textColor: 255 },
//       styles: { fontSize: 10 },
//     })

//     yPos = (doc as any).lastAutoTable.finalY + 15

//     // Inventory by Category
//     if (data.byCategory.length > 0) {
//       doc.setFontSize(14)
//       doc.text('INVENTORY BY CATEGORY', 14, yPos)
//       yPos += 10

//       const categoryData = data.byCategory.map((cat) => [
//         cat.category,
//         cat.productCount.toString(),
//         cat.totalStock.toString(),
//         `৳${cat.valuation.toLocaleString()}`,
//       ])

//       autoTable(doc, {
//         startY: yPos,
//         head: [['Category', 'Products', 'Stock', 'Valuation']],
//         body: categoryData,
//         theme: 'striped',
//         styles: { fontSize: 9 },
//       })

//       yPos = (doc as any).lastAutoTable.finalY + 15
//     }

//     // Low Stock Products
//     if (data.lowStock.length > 0) {
//       doc.setFontSize(14)
//       doc.text('LOW STOCK PRODUCTS', 14, yPos)
//       yPos += 10

//       const lowStockData = data.lowStock.map((p) => [
//         p.name,
//         p.category || '-',
//         p.stockQuantity.toString(),
//         p.lowStockThreshold.toString(),
//         `৳${p.valuation.toLocaleString()}`,
//       ])

//       autoTable(doc, {
//         startY: yPos,
//         head: [['Product', 'Category', 'Stock', 'Threshold', 'Valuation']],
//         body: lowStockData,
//         theme: 'striped',
//         headStyles: { fillColor: [239, 68, 68], textColor: 255 },
//         styles: { fontSize: 8 },
//       })

//       yPos = (doc as any).lastAutoTable.finalY + 15
//     }

//     // Out of Stock
//     if (data.outOfStock.length > 0) {
//       doc.setFontSize(14)
//       doc.text('OUT OF STOCK PRODUCTS', 14, yPos)
//       yPos += 10

//       const outOfStockData = data.outOfStock.map((p) => [
//         p.name,
//         p.category || '-',
//         `৳${p.purchasePrice.toLocaleString()}`,
//         `৳${p.sellingPrice.toLocaleString()}`,
//       ])

//       autoTable(doc, {
//         startY: yPos,
//         head: [['Product', 'Category', 'Purchase Price', 'Selling Price']],
//         body: outOfStockData,
//         theme: 'striped',
//         headStyles: { fillColor: [239, 68, 68], textColor: 255 },
//         styles: { fontSize: 8 },
//       })

//       yPos = (doc as any).lastAutoTable.finalY + 15
//     }

//     // Top Valued Products
//     if (data.topValued.length > 0) {
//       doc.setFontSize(14)
//       doc.text('TOP VALUED PRODUCTS', 14, yPos)
//       yPos += 10

//       const topValuedData = data.topValued
//         .slice(0, 15)
//         .map((p) => [
//           p.name,
//           p.category || '-',
//           p.stockQuantity.toString(),
//           `৳${p.valuation.toLocaleString()}`,
//           `৳${p.potentialRevenue.toLocaleString()}`,
//         ])

//       autoTable(doc, {
//         startY: yPos,
//         head: [
//           ['Product', 'Category', 'Stock', 'Valuation', 'Potential Revenue'],
//         ],
//         body: topValuedData,
//         theme: 'striped',
//         headStyles: { fillColor: [34, 197, 94], textColor: 255 },
//         styles: { fontSize: 8 },
//       })
//     }

//     // Footer
//     const pageCount = doc.getNumberOfPages()
//     for (let i = 1; i <= pageCount; i++) {
//       doc.setPage(i)
//       doc.setFontSize(8)
//       doc.setTextColor(150, 150, 150)
//       doc.text(
//         `Generated on ${new Date().toLocaleDateString()} - Page ${i} of ${pageCount}`,
//         105,
//         doc.internal.pageSize.height - 10,
//         { align: 'center' }
//       )
//     }

//     doc.save(`Inventory-Report-${new Date().toISOString().split('T')[0]}.pdf`)
//   }

//   const exportToExcel = () => {
//     if (!data) return

//     const wb = XLSX.utils.book_new()

//     // Summary Sheet
//     const summaryData = [
//       ['INVENTORY REPORT SUMMARY'],
//       ['Generated On', new Date().toLocaleDateString()],
//       [''],
//       ['Metric', 'Value'],
//       ['Total Products', data.summary.totalProducts],
//       ['Total Stock Quantity', data.summary.totalStockQuantity],
//       ['Total Valuation', data.summary.totalValuation],
//       ['Potential Revenue', data.summary.potentialRevenue],
//       ['Potential Profit', data.summary.potentialProfit],
//       ['Low Stock Items', data.summary.lowStockCount],
//     ]
//     const summaryWs = XLSX.utils.aoa_to_sheet(summaryData)
//     XLSX.utils.book_append_sheet(wb, summaryWs, 'Summary')

//     // Category Breakdown Sheet
//     if (data.byCategory.length > 0) {
//       const categoryData = [
//         ['INVENTORY BY CATEGORY'],
//         ['Category', 'Product Count', 'Total Stock', 'Valuation'],
//         ...data.byCategory.map((cat) => [
//           cat.category,
//           cat.productCount,
//           cat.totalStock,
//           cat.valuation,
//         ]),
//       ]
//       const categoryWs = XLSX.utils.aoa_to_sheet(categoryData)
//       XLSX.utils.book_append_sheet(wb, categoryWs, 'By Category')
//     }

//     // Low Stock Sheet
//     if (data.lowStock.length > 0) {
//       const lowStockData = [
//         ['LOW STOCK PRODUCTS'],
//         [
//           'Product',
//           'Category',
//           'Stock',
//           'Threshold',
//           'Purchase Price',
//           'Selling Price',
//           'Valuation',
//         ],
//         ...data.lowStock.map((p) => [
//           p.name,
//           p.category || '-',
//           p.stockQuantity,
//           p.lowStockThreshold,
//           p.purchasePrice,
//           p.sellingPrice,
//           p.valuation,
//         ]),
//       ]
//       const lowStockWs = XLSX.utils.aoa_to_sheet(lowStockData)
//       XLSX.utils.book_append_sheet(wb, lowStockWs, 'Low Stock')
//     }

//     // Out of Stock Sheet
//     if (data.outOfStock.length > 0) {
//       const outOfStockData = [
//         ['OUT OF STOCK PRODUCTS'],
//         ['Product', 'Category', 'Purchase Price', 'Selling Price'],
//         ...data.outOfStock.map((p) => [
//           p.name,
//           p.category || '-',
//           p.purchasePrice,
//           p.sellingPrice,
//         ]),
//       ]
//       const outOfStockWs = XLSX.utils.aoa_to_sheet(outOfStockData)
//       XLSX.utils.book_append_sheet(wb, outOfStockWs, 'Out of Stock')
//     }

//     // Top Valued Sheet
//     if (data.topValued.length > 0) {
//       const topValuedData = [
//         ['TOP VALUED PRODUCTS'],
//         [
//           'Product',
//           'Category',
//           'Stock',
//           'Purchase Price',
//           'Selling Price',
//           'Valuation',
//           'Potential Revenue',
//         ],
//         ...data.topValued.map((p) => [
//           p.name,
//           p.category || '-',
//           p.stockQuantity,
//           p.purchasePrice,
//           p.sellingPrice,
//           p.valuation,
//           p.potentialRevenue,
//         ]),
//       ]
//       const topValuedWs = XLSX.utils.aoa_to_sheet(topValuedData)
//       XLSX.utils.book_append_sheet(wb, topValuedWs, 'Top Valued')
//     }

//     // Movements Sheet
//     if (data.movements.length > 0) {
//       const movementsData = [
//         ['INVENTORY MOVEMENTS (Last 30 Days)'],
//         ['Type', 'Transaction Count', 'Total Quantity', 'Total Value'],
//         ...data.movements.map((m) => [
//           m.type,
//           m.transactionCount,
//           m.totalQuantity,
//           m.totalValue,
//         ]),
//       ]
//       const movementsWs = XLSX.utils.aoa_to_sheet(movementsData)
//       XLSX.utils.book_append_sheet(wb, movementsWs, 'Movements')
//     }

//     XLSX.writeFile(
//       wb,
//       `Inventory-Report-${new Date().toISOString().split('T')[0]}.xlsx`
//     )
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

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">Inventory Report</h1>
//           <p className="text-gray-600 mt-1">
//             Stock levels and valuation analysis
//           </p>
//         </div>
//         <div className="flex gap-3">
//           <button
//             onClick={fetchData}
//             className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
//           >
//             Refresh
//           </button>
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

//       {/* Summary Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div className="bg-white rounded-lg shadow p-6">
//           <p className="text-sm text-gray-600">Total Products</p>
//           <p className="text-2xl font-bold text-gray-900 mt-2">
//             {data.summary.totalProducts}
//           </p>
//         </div>
//         <div className="bg-white rounded-lg shadow p-6">
//           <p className="text-sm text-gray-600">Total Valuation</p>
//           <p className="text-2xl font-bold text-blue-600 mt-2">
//             ৳{data.summary.totalValuation.toLocaleString()}
//           </p>
//         </div>
//         <div className="bg-white rounded-lg shadow p-6">
//           <p className="text-sm text-gray-600">Potential Profit</p>
//           <p className="text-2xl font-bold text-green-600 mt-2">
//             ৳{data.summary.potentialProfit.toLocaleString()}
//           </p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div className="bg-white rounded-lg shadow p-6">
//           <p className="text-sm text-gray-600">Total Stock Quantity</p>
//           <p className="text-2xl font-bold text-purple-600 mt-2">
//             {data.summary.totalStockQuantity.toLocaleString()}
//           </p>
//         </div>
//         <div className="bg-white rounded-lg shadow p-6">
//           <div className="flex items-center gap-2">
//             <AlertCircle className="w-5 h-5 text-red-600" />
//             <div>
//               <p className="text-sm text-gray-600">Low Stock Items</p>
//               <p className="text-2xl font-bold text-red-600 mt-2">
//                 {data.summary.lowStockCount}
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Inventory by Category */}
//       {data.byCategory.length > 0 && (
//         <div className="bg-white rounded-lg shadow">
//           <div className="p-6 border-b">
//             <h2 className="text-xl font-bold text-gray-900">
//               Inventory by Category
//             </h2>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50 border-b">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Category
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Products
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Total Stock
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Valuation
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {data.byCategory.map((category, index) => (
//                   <tr key={index} className="hover:bg-gray-50">
//                     <td className="px-6 py-4 font-medium text-gray-900">
//                       {category.category}
//                     </td>
//                     <td className="px-6 py-4 text-gray-600">
//                       {category.productCount}
//                     </td>
//                     <td className="px-6 py-4 text-gray-600">
//                       {category.totalStock}
//                     </td>
//                     <td className="px-6 py-4 text-gray-900 font-semibold">
//                       ৳{category.valuation.toLocaleString()}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Low Stock Products */}
//         {data.lowStock.length > 0 && (
//           <div className="bg-white rounded-lg shadow">
//             <div className="p-6 border-b">
//               <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
//                 <AlertCircle className="w-5 h-5 text-red-600" />
//                 Low Stock Products
//               </h2>
//             </div>
//             <div className="p-6">
//               <div className="space-y-4">
//                 {data.lowStock.slice(0, 10).map((product) => (
//                   <div
//                     key={product.id}
//                     className="flex justify-between items-center py-2 border-b last:border-0"
//                   >
//                     <div>
//                       <p className="font-medium text-gray-900">
//                         {product.name}
//                       </p>
//                       <p className="text-sm text-gray-500">
//                         Stock: {product.stockQuantity} / Threshold:{' '}
//                         {product.lowStockThreshold}
//                       </p>
//                     </div>
//                     <p className="text-lg font-semibold text-gray-900">
//                       ৳{product.valuation.toLocaleString()}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Out of Stock */}
//         {data.outOfStock.length > 0 && (
//           <div className="bg-white rounded-lg shadow">
//             <div className="p-6 border-b">
//               <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
//                 <AlertCircle className="w-5 h-5 text-red-600" />
//                 Out of Stock ({data.outOfStock.length})
//               </h2>
//             </div>
//             <div className="p-6">
//               <div className="space-y-3">
//                 {data.outOfStock.slice(0, 10).map((product) => (
//                   <div
//                     key={product.id}
//                     className="flex justify-between items-center py-2 border-b last:border-0"
//                   >
//                     <div>
//                       <p className="font-medium text-gray-900">
//                         {product.name}
//                       </p>
//                       <p className="text-sm text-gray-500">
//                         {product.category || 'Uncategorized'}
//                       </p>
//                     </div>
//                     <p className="text-sm text-gray-600">Out of Stock</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Top Valued Products */}
//       {data.topValued.length > 0 && (
//         <div className="bg-white rounded-lg shadow">
//           <div className="p-6 border-b">
//             <h2 className="text-xl font-bold text-gray-900">
//               Top Valued Products
//             </h2>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50 border-b">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Product
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Category
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Stock
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Valuation
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Potential Revenue
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {data.topValued.map((product) => (
//                   <tr key={product.id} className="hover:bg-gray-50">
//                     <td className="px-6 py-4 font-medium text-gray-900">
//                       {product.name}
//                     </td>
//                     <td className="px-6 py-4 text-gray-600">
//                       {product.category || '-'}
//                     </td>
//                     <td className="px-6 py-4 text-gray-600">
//                       {product.stockQuantity}
//                     </td>
//                     <td className="px-6 py-4 text-gray-900 font-semibold">
//                       ৳{product.valuation.toLocaleString()}
//                     </td>
//                     <td className="px-6 py-4 text-green-600 font-semibold">
//                       ৳{product.potentialRevenue.toLocaleString()}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

'use client'

import { useEffect, useState, useCallback } from 'react'
import {
  Download,
  Package,
  AlertCircle,
  TrendingUp,
  RefreshCcw,
  Star,
} from 'lucide-react'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'

interface InventoryReportData {
  summary: {
    totalProducts: number
    totalStockQuantity: number
    totalValuation: number
    potentialRevenue: number
    potentialProfit: number
    lowStockCount: number
  }
  byCategory: Array<{
    category: string
    productCount: number
    totalStock: number
    valuation: number
  }>
  lowStock: Array<{
    id: number
    name: string
    category: string
    stockQuantity: number
    lowStockThreshold: number
    purchasePrice: number
    sellingPrice: number
    valuation: number
  }>
  outOfStock: Array<{
    id: number
    name: string
    category: string
    purchasePrice: number
    sellingPrice: number
  }>
  topValued: Array<{
    id: number
    name: string
    category: string
    stockQuantity: number
    purchasePrice: number
    sellingPrice: number
    valuation: number
    potentialRevenue: number
  }>
  movements: Array<{
    type: string
    transactionCount: number
    totalQuantity: number
    totalValue: number
  }>
}

export default function InventoryReportPage() {
  const [data, setData] = useState<InventoryReportData | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/reports/inventory')
      const result = await res.json()
      setData(result)
    } catch (error) {
      console.error('Failed to fetch inventory report:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // --- PERFECT PDF EXPORT ---
  const exportToPDF = () => {
    if (!data) return

    const doc = new jsPDF()
    const today = new Date().toLocaleDateString()

    // 1. Branded Header
    doc.setFillColor(31, 41, 55)
    doc.rect(0, 0, 210, 35, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(22)
    doc.text('INVENTORY ANALYSIS REPORT', 14, 22)
    doc.setFontSize(10)
    doc.text(`Generated on: ${today} | Confidential Business Data`, 14, 30)

    let yPos = 45

    // 2. Executive Summary
    doc.setTextColor(31, 41, 55)
    doc.setFontSize(14)
    doc.text('EXECUTIVE SUMMARY', 14, yPos)

    autoTable(doc, {
      startY: yPos + 5,
      head: [['Inventory Metric', 'Value']],
      body: [
        ['Total Unique Products', data.summary.totalProducts.toString()],
        [
          'Total Stock on Hand',
          data.summary.totalStockQuantity.toLocaleString(),
        ],
        [
          'Total Inventory Valuation',
          `TK ${data.summary.totalValuation.toLocaleString()}`,
        ],
        [
          'Potential Revenue',
          `TK ${data.summary.potentialRevenue.toLocaleString()}`,
        ],
        [
          'Potential Profit',
          `TK ${data.summary.potentialProfit.toLocaleString()}`,
        ],
        ['Low Stock Alerts', data.summary.lowStockCount.toString()],
      ],
      theme: 'grid',
      headStyles: { fillColor: [59, 130, 246] },
    })

    yPos = (doc as any).lastAutoTable.finalY + 15

    // 3. Category Breakdown
    if (data.byCategory.length > 0) {
      doc.setFontSize(14)
      doc.text('INVENTORY BY CATEGORY', 14, yPos)
      autoTable(doc, {
        startY: yPos + 5,
        head: [['Category', 'Products', 'Stock', 'Valuation']],
        body: data.byCategory.map((c) => [
          c.category,
          c.productCount,
          c.totalStock.toLocaleString(),
          `TK ${c.valuation.toLocaleString()}`,
        ]),
        theme: 'striped',
        headStyles: { fillColor: [107, 114, 128] },
      })
      yPos = (doc as any).lastAutoTable.finalY + 15
    }

    // 4. Top Valued Assets
    if (data.topValued.length > 0) {
      if (yPos > 240) {
        doc.addPage()
        yPos = 20
      }
      doc.setTextColor(21, 128, 61)
      doc.text('TOP VALUED ASSETS', 14, yPos)
      autoTable(doc, {
        startY: yPos + 5,
        head: [['Product', 'Stock', 'Valuation', 'Potential Revenue']],
        body: data.topValued
          .slice(0, 10)
          .map((p) => [
            p.name,
            p.stockQuantity.toLocaleString(),
            `TK ${p.valuation.toLocaleString()}`,
            `TK ${p.potentialRevenue.toLocaleString()}`,
          ]),
        headStyles: { fillColor: [21, 128, 61] },
      })
      yPos = (doc as any).lastAutoTable.finalY + 15
    }

    // Footer
    const pages = doc.getNumberOfPages()
    for (let i = 1; i <= pages; i++) {
      doc.setPage(i)
      doc.setFontSize(8)
      doc.setTextColor(150)
      doc.text(
        `Page ${i} of ${pages} | Report Generated via Inventory System`,
        105,
        285,
        { align: 'center' }
      )
    }

    doc.save(`Inventory_Report_${new Date().toISOString().split('T')[0]}.pdf`)
  }

  // --- PERFECT EXCEL EXPORT ---
  const exportToExcel = () => {
    if (!data) return

    const wb = XLSX.utils.book_new()

    const summaryRows = [
      ['INVENTORY REPORT SUMMARY'],
      ['Generated On', new Date().toLocaleString()],
      [],
      ['Metric', 'Value'],
      ['Total Products', data.summary.totalProducts],
      ['Total Stock Quantity', data.summary.totalStockQuantity],
      ['Total Valuation', data.summary.totalValuation],
      ['Potential Revenue', data.summary.potentialRevenue],
      ['Potential Profit', data.summary.potentialProfit],
      ['Low Stock Items', data.summary.lowStockCount],
    ]
    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.aoa_to_sheet(summaryRows),
      'Summary'
    )

    if (data.byCategory.length > 0) {
      XLSX.utils.book_append_sheet(
        wb,
        XLSX.utils.json_to_sheet(data.byCategory),
        'Category Analysis'
      )
    }

    if (data.topValued.length > 0) {
      const wsTop = XLSX.utils.json_to_sheet(
        data.topValued.map((item) => ({
          Name: item.name,
          Category: item.category,
          Stock: item.stockQuantity,
          'Purchase Price': item.purchasePrice,
          'Selling Price': item.sellingPrice,
          Valuation: item.valuation,
          'Potential Revenue': item.potentialRevenue,
        }))
      )
      XLSX.utils.book_append_sheet(wb, wsTop, 'High Value Assets')
    }

    XLSX.writeFile(
      wb,
      `Inventory_Analysis_${new Date().toISOString().split('T')[0]}.xlsx`
    )
  }

  if (loading || !data) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <RefreshCcw className="w-12 h-12 animate-spin text-blue-600" />
        <p className="text-gray-600 font-medium">
          Generating Live Report Data...
        </p>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Inventory Intelligence
          </h1>
          <p className="text-gray-500 mt-1">
            Real-time valuation and stock health analysis.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchData}
            className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
          >
            Refresh Data
          </button>
          <button
            onClick={exportToPDF}
            className="flex items-center gap-2 px-4 py-2 bg-rose-600 text-white rounded-lg font-bold hover:bg-rose-700 transition-all shadow-lg shadow-rose-100"
          >
            <Download size={18} /> PDF
          </button>
          <button
            onClick={exportToExcel}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
          >
            <Download size={18} /> Excel
          </button>
        </div>
      </div>

      {/* Numerical Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Assets"
          value={`৳${data.summary.totalValuation.toLocaleString()}`}
          icon={<TrendingUp className="text-blue-600" />}
          subtitle="Net inventory value"
        />
        <StatCard
          title="Potential Revenue"
          value={`৳${data.summary.potentialRevenue.toLocaleString()}`}
          icon={<Package className="text-emerald-600" />}
          subtitle="Expected sales value"
        />
        <StatCard
          title="Total Stock"
          value={data.summary.totalStockQuantity.toLocaleString()}
          icon={<Package className="text-purple-600" />}
          subtitle="Total units in stock"
        />
        <StatCard
          title="Stock Alerts"
          value={data.summary.lowStockCount}
          icon={<AlertCircle className="text-rose-600" />}
          subtitle="Units requiring restock"
          isAlert={data.summary.lowStockCount > 0}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Category breakdown */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-lg font-bold text-gray-800">
              Category Valuation
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50/50 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Products</th>
                  <th className="px-6 py-4">Stock</th>
                  <th className="px-6 py-4 text-right">Total Valuation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.byCategory.map((cat, i) => (
                  <tr key={i} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-6 py-4 font-bold text-gray-700">
                      {cat.category}
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {cat.productCount}
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {cat.totalStock.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right font-black text-gray-900">
                      ৳{cat.valuation.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Sidebar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="px-6 py-5 border-b border-rose-100 bg-rose-50/30">
            <h2 className="text-lg font-bold text-rose-700 flex items-center gap-2">
              <AlertCircle size={20} /> Low Stock List
            </h2>
          </div>
          <div className="p-6 space-y-4">
            {data.lowStock.slice(0, 6).map((product) => (
              <div
                key={product.id}
                className="flex justify-between items-center p-3 rounded-xl bg-gray-50 border border-gray-100"
              >
                <div>
                  <p className="font-bold text-gray-800 text-sm">
                    {product.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    Current: {product.stockQuantity}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-rose-600 bg-rose-100 px-2 py-1 rounded-md mb-1">
                    Limit: {product.lowStockThreshold}
                  </p>
                </div>
              </div>
            ))}
            {data.lowStock.length === 0 && (
              <p className="text-center text-gray-400 text-sm">
                All stock levels healthy
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Top Valued Assets Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 bg-emerald-50/30">
          <h2 className="text-lg font-bold text-emerald-800 flex items-center gap-2">
            <Star size={20} className="text-emerald-600" /> Top Valued Inventory
            Assets
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 text-xs font-bold text-gray-400 uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4">Product Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Valuation</th>
                <th className="px-6 py-4 text-right">Potential Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.topValued.slice(0, 10).map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-emerald-50/30 transition-colors"
                >
                  <td className="px-6 py-4 font-bold text-gray-800">
                    {product.name}
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {product.category || '-'}
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {product.stockQuantity.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-900">
                    ৳{product.valuation.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right font-black text-emerald-600">
                    ৳{product.potentialRevenue.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, icon, subtitle, isAlert }: any) {
  return (
    <div
      className={`p-6 bg-white rounded-2xl border transition-all shadow-sm ${
        isAlert
          ? 'border-rose-200 ring-4 ring-rose-50'
          : 'border-gray-100 hover:shadow-md'
      }`}
    >
      <div className="flex justify-between items-start">
        <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
      </div>
      <div className="mt-4">
        <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">
          {title}
        </p>
        <p
          className={`text-3xl font-black mt-1 ${
            isAlert ? 'text-rose-600' : 'text-gray-900'
          }`}
        >
          {value}
        </p>
        <p className="text-xs text-gray-500 mt-1 font-medium italic">
          {subtitle}
        </p>
      </div>
    </div>
  )
}
