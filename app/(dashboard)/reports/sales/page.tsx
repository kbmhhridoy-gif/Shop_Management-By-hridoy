// 'use client';

// import { useEffect, useState } from 'react';
// import { Download, Calendar, DollarSign, TrendingUp } from 'lucide-react';
// import jsPDF from 'jspdf';
// import autoTable from 'jspdf-autotable';
// import * as XLSX from 'xlsx';

// interface SalesReportData {
//   period: {
//     startDate: string;
//     endDate: string;
//   };
//   summary: {
//     totalTransactions: number;
//     totalRevenue: number;
//     averageSale: number;
//     maxSale: number;
//     minSale: number;
//   };
//   byPaymentMethod: Array<{
//     method: string;
//     count: number;
//     total: number;
//   }>;
//   dailySales: Array<{
//     date: string;
//     transactionCount: number;
//     totalAmount: number;
//   }>;
//   topProducts: Array<{
//     id: number;
//     name: string;
//     category: string;
//     totalQuantitySold: number;
//     totalRevenue: number;
//     saleCount: number;
//   }>;
//   byCustomer: Array<{
//     customerType: string;
//     count: number;
//     total: number;
//   }>;
// }

// export default function SalesReportPage() {
//   const [data, setData] = useState<SalesReportData | null>(null);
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
//       setLoading(true);
//       const res = await fetch(
//         `/api/reports/sales?startDate=${dateRange.startDate}&endDate=${dateRange.endDate}`
//       );
//       const result = await res.json();
//       setData(result);
//     } catch (error) {
//       console.error('Failed to fetch sales report:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const exportToPDF = () => {
//     if (!data) return;

//     const doc = new jsPDF();
//     const periodText = `${new Date(data.period.startDate).toLocaleDateString()} - ${new Date(data.period.endDate).toLocaleDateString()}`;

//     // Title
//     doc.setFontSize(20);
//     doc.text('Sales Report', 14, 20);
//     doc.setFontSize(12);
//     doc.setTextColor(100, 100, 100);
//     doc.text(`Period: ${periodText}`, 14, 30);
//     doc.setTextColor(0, 0, 0);

//     let yPos = 45;

//     // Summary Section
//     doc.setFontSize(14);
//     doc.text('SUMMARY', 14, yPos);
//     yPos += 10;

//     const summaryData = [
//       ['Total Transactions', data.summary.totalTransactions.toString()],
//       ['Total Revenue', `৳${data.summary.totalRevenue.toLocaleString()}`],
//       ['Average Sale', `৳${data.summary.averageSale.toLocaleString()}`],
//       ['Max Sale', `৳${data.summary.maxSale.toLocaleString()}`],
//       ['Min Sale', `৳${data.summary.minSale.toLocaleString()}`],
//     ];

//     autoTable(doc, {
//       startY: yPos,
//       head: [['Metric', 'Value']],
//       body: summaryData,
//       theme: 'striped',
//       headStyles: { fillColor: [59, 130, 246], textColor: 255 },
//       styles: { fontSize: 10 },
//     });

//     yPos = (doc as any).lastAutoTable.finalY + 15;

//     // Payment Method Breakdown
//     if (data.byPaymentMethod.length > 0) {
//       doc.setFontSize(14);
//       doc.text('SALES BY PAYMENT METHOD', 14, yPos);
//       yPos += 10;

//       const paymentData = data.byPaymentMethod.map(pm => [
//         pm.method.toUpperCase(),
//         `৳${pm.total.toLocaleString()}`,
//         `${pm.count} transactions`
//       ]);

//       autoTable(doc, {
//         startY: yPos,
//         head: [['Payment Method', 'Total', 'Count']],
//         body: paymentData,
//         theme: 'striped',
//         styles: { fontSize: 9 },
//       });

//       yPos = (doc as any).lastAutoTable.finalY + 15;
//     }

//     // Top Products
//     if (data.topProducts.length > 0) {
//       doc.setFontSize(14);
//       doc.text('TOP SELLING PRODUCTS', 14, yPos);
//       yPos += 10;

//       const productsData = data.topProducts.slice(0, 10).map(p => [
//         p.name,
//         p.category || '-',
//         p.totalQuantitySold.toString(),
//         `৳${p.totalRevenue.toLocaleString()}`,
//         p.saleCount.toString()
//       ]);

//       autoTable(doc, {
//         startY: yPos,
//         head: [['Product', 'Category', 'Qty Sold', 'Revenue', 'Sales']],
//         body: productsData,
//         theme: 'striped',
//         styles: { fontSize: 8 },
//       });

//       yPos = (doc as any).lastAutoTable.finalY + 15;
//     }

//     // Daily Sales (if not too many)
//     if (data.dailySales.length <= 30) {
//       doc.setFontSize(14);
//       doc.text('DAILY SALES BREAKDOWN', 14, yPos);
//       yPos += 10;

//       const dailyData = data.dailySales.map(ds => [
//         new Date(ds.date).toLocaleDateString(),
//         ds.transactionCount.toString(),
//         `৳${ds.totalAmount.toLocaleString()}`
//       ]);

//       autoTable(doc, {
//         startY: yPos,
//         head: [['Date', 'Transactions', 'Total']],
//         body: dailyData,
//         theme: 'striped',
//         styles: { fontSize: 8 },
//       });
//     }

//     // Footer
//     const pageCount = doc.getNumberOfPages();
//     for (let i = 1; i <= pageCount; i++) {
//       doc.setPage(i);
//       doc.setFontSize(8);
//       doc.setTextColor(150, 150, 150);
//       doc.text(
//         `Generated on ${new Date().toLocaleDateString()} - Page ${i} of ${pageCount}`,
//         105,
//         doc.internal.pageSize.height - 10,
//         { align: 'center' }
//       );
//     }

//     doc.save(`Sales-Report-${data.period.startDate}-to-${data.period.endDate}.pdf`);
//   };

//   const exportToExcel = () => {
//     if (!data) return;

//     const wb = XLSX.utils.book_new();

//     // Summary Sheet
//     const summaryData = [
//       ['SALES REPORT SUMMARY'],
//       ['Period', `${data.period.startDate} to ${data.period.endDate}`],
//       [''],
//       ['Metric', 'Value'],
//       ['Total Transactions', data.summary.totalTransactions],
//       ['Total Revenue', data.summary.totalRevenue],
//       ['Average Sale', data.summary.averageSale],
//       ['Max Sale', data.summary.maxSale],
//       ['Min Sale', data.summary.minSale],
//     ];
//     const summaryWs = XLSX.utils.aoa_to_sheet(summaryData);
//     XLSX.utils.book_append_sheet(wb, summaryWs, 'Summary');

//     // Payment Method Sheet
//     if (data.byPaymentMethod.length > 0) {
//       const paymentData = [
//         ['PAYMENT METHOD BREAKDOWN'],
//         ['Payment Method', 'Count', 'Total'],
//         ...data.byPaymentMethod.map(pm => [pm.method, pm.count, pm.total]),
//       ];
//       const paymentWs = XLSX.utils.aoa_to_sheet(paymentData);
//       XLSX.utils.book_append_sheet(wb, paymentWs, 'Payment Methods');
//     }

//     // Top Products Sheet
//     if (data.topProducts.length > 0) {
//       const productsData = [
//         ['TOP SELLING PRODUCTS'],
//         ['Product', 'Category', 'Quantity Sold', 'Revenue', 'Sale Count'],
//         ...data.topProducts.map(p => [
//           p.name,
//           p.category || '-',
//           p.totalQuantitySold,
//           p.totalRevenue,
//           p.saleCount,
//         ]),
//       ];
//       const productsWs = XLSX.utils.aoa_to_sheet(productsData);
//       XLSX.utils.book_append_sheet(wb, productsWs, 'Top Products');
//     }

//     // Daily Sales Sheet
//     if (data.dailySales.length > 0) {
//       const dailyData = [
//         ['DAILY SALES BREAKDOWN'],
//         ['Date', 'Transaction Count', 'Total Amount'],
//         ...data.dailySales.map(ds => [
//           ds.date,
//           ds.transactionCount,
//           ds.totalAmount,
//         ]),
//       ];
//       const dailyWs = XLSX.utils.aoa_to_sheet(dailyData);
//       XLSX.utils.book_append_sheet(wb, dailyWs, 'Daily Sales');
//     }

//     // Customer Breakdown Sheet
//     if (data.byCustomer.length > 0) {
//       const customerData = [
//         ['CUSTOMER BREAKDOWN'],
//         ['Customer Type', 'Count', 'Total'],
//         ...data.byCustomer.map(c => [c.customerType, c.count, c.total]),
//       ];
//       const customerWs = XLSX.utils.aoa_to_sheet(customerData);
//       XLSX.utils.book_append_sheet(wb, customerWs, 'Customers');
//     }

//     XLSX.writeFile(wb, `Sales-Report-${data.period.startDate}-to-${data.period.endDate}.xlsx`);
//   };

//   if (loading || !data) {
//     return (
//       <div className="flex items-center justify-center h-96">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading report...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">Sales Report</h1>
//           <p className="text-gray-600 mt-1">
//             {new Date(data.period.startDate).toLocaleDateString()} - {new Date(data.period.endDate).toLocaleDateString()}
//           </p>
//         </div>
//         <div className="flex gap-3">
//           <div className="flex gap-2 items-center">
//             <Calendar className="w-5 h-5 text-gray-400" />
//             <input
//               type="date"
//               value={dateRange.startDate}
//               onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
//               className="px-3 py-2 border border-gray-300 rounded-lg"
//             />
//             <span className="text-gray-600">to</span>
//             <input
//               type="date"
//               value={dateRange.endDate}
//               onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
//               className="px-3 py-2 border border-gray-300 rounded-lg"
//             />
//           </div>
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
//       <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
//         <div className="bg-white rounded-lg shadow p-6">
//           <p className="text-sm text-gray-600">Total Transactions</p>
//           <p className="text-2xl font-bold text-gray-900 mt-2">{data.summary.totalTransactions}</p>
//         </div>
//         <div className="bg-white rounded-lg shadow p-6">
//           <p className="text-sm text-gray-600">Total Revenue</p>
//           <p className="text-2xl font-bold text-green-600 mt-2">৳{data.summary.totalRevenue.toLocaleString()}</p>
//         </div>
//         <div className="bg-white rounded-lg shadow p-6">
//           <p className="text-sm text-gray-600">Average Sale</p>
//           <p className="text-2xl font-bold text-blue-600 mt-2">৳{data.summary.averageSale.toLocaleString()}</p>
//         </div>
//         <div className="bg-white rounded-lg shadow p-6">
//           <p className="text-sm text-gray-600">Max Sale</p>
//           <p className="text-2xl font-bold text-purple-600 mt-2">৳{data.summary.maxSale.toLocaleString()}</p>
//         </div>
//         <div className="bg-white rounded-lg shadow p-6">
//           <p className="text-sm text-gray-600">Min Sale</p>
//           <p className="text-2xl font-bold text-orange-600 mt-2">৳{data.summary.minSale.toLocaleString()}</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Payment Method Breakdown */}
//         <div className="bg-white rounded-lg shadow">
//           <div className="p-6 border-b">
//             <h2 className="text-xl font-bold text-gray-900">Sales by Payment Method</h2>
//           </div>
//           <div className="p-6">
//             <div className="space-y-4">
//               {data.byPaymentMethod.map((pm, index) => (
//                 <div key={index} className="flex justify-between items-center">
//                   <div>
//                     <p className="font-medium text-gray-900 capitalize">{pm.method}</p>
//                     <p className="text-sm text-gray-500">{pm.count} transactions</p>
//                   </div>
//                   <p className="text-lg font-semibold text-gray-900">৳{pm.total.toLocaleString()}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Customer Breakdown */}
//         <div className="bg-white rounded-lg shadow">
//           <div className="p-6 border-b">
//             <h2 className="text-xl font-bold text-gray-900">Sales by Customer Type</h2>
//           </div>
//           <div className="p-6">
//             <div className="space-y-4">
//               {data.byCustomer.map((customer, index) => (
//                 <div key={index} className="flex justify-between items-center">
//                   <div>
//                     <p className="font-medium text-gray-900">{customer.customerType}</p>
//                     <p className="text-sm text-gray-500">{customer.count} sales</p>
//                   </div>
//                   <p className="text-lg font-semibold text-gray-900">৳{customer.total.toLocaleString()}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Top Products */}
//       {data.topProducts.length > 0 && (
//         <div className="bg-white rounded-lg shadow">
//           <div className="p-6 border-b">
//             <h2 className="text-xl font-bold text-gray-900">Top Selling Products</h2>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50 border-b">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity Sold</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sales Count</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {data.topProducts.map((product) => (
//                   <tr key={product.id} className="hover:bg-gray-50">
//                     <td className="px-6 py-4 font-medium text-gray-900">{product.name}</td>
//                     <td className="px-6 py-4 text-gray-600">{product.category || '-'}</td>
//                     <td className="px-6 py-4 text-gray-900">{product.totalQuantitySold}</td>
//                     <td className="px-6 py-4 text-gray-900 font-semibold">৳{product.totalRevenue.toLocaleString()}</td>
//                     <td className="px-6 py-4 text-gray-600">{product.saleCount}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       {/* Daily Sales */}
//       {data.dailySales.length > 0 && (
//         <div className="bg-white rounded-lg shadow">
//           <div className="p-6 border-b">
//             <h2 className="text-xl font-bold text-gray-900">Daily Sales Breakdown</h2>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50 border-b">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Transactions</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Amount</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {data.dailySales.map((daily, index) => (
//                   <tr key={index} className="hover:bg-gray-50">
//                     <td className="px-6 py-4 text-gray-900">{new Date(daily.date).toLocaleDateString()}</td>
//                     <td className="px-6 py-4 text-gray-600">{daily.transactionCount}</td>
//                     <td className="px-6 py-4 text-gray-900 font-semibold">৳{daily.totalAmount.toLocaleString()}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

'use client'

import { useEffect, useState, useCallback } from 'react'
import { Download, Calendar, Loader2 } from 'lucide-react'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'
import toast from 'react-hot-toast'

interface SalesReportData {
  period: { startDate: string; endDate: string }
  summary: {
    totalTransactions: number
    totalRevenue: number
    averageSale: number
    maxSale: number
    minSale: number
  }
  byPaymentMethod: Array<{ method: string; count: number; total: number }>
  dailySales: Array<{
    date: string
    transactionCount: number
    totalAmount: number
  }>
  topProducts: Array<{
    id: number
    name: string
    category: string
    totalQuantitySold: number
    totalRevenue: number
    saleCount: number
  }>
  byCustomer: Array<{ customerType: string; count: number; total: number }>
}

export default function SalesReportPage() {
  const [data, setData] = useState<SalesReportData | null>(null)
  const [loading, setLoading] = useState(true)
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().setDate(1)).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  })

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const res = await fetch(
        `/api/reports/sales?startDate=${dateRange.startDate}&endDate=${dateRange.endDate}`
      )
      const result = await res.json()
      setData(result)
    } catch (error) {
      toast.error('Failed to fetch sales report')
    } finally {
      setLoading(false)
    }
  }, [dateRange])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const exportToPDF = () => {
    if (!data) return
    const doc = new jsPDF()
    const periodText = `${data.period.startDate} to ${data.period.endDate}`

    // 1. Header
    doc.setFontSize(22)
    doc.setTextColor(40)
    doc.text('SALES PERFORMANCE REPORT', 14, 20)
    doc.setFontSize(10)
    doc.setTextColor(100)
    doc.text(`Report Duration: ${periodText}`, 14, 28)
    doc.text(`Exported On: ${new Date().toLocaleString()}`, 14, 33)

    // 2. Summary Table (Value/Metric focus)
    autoTable(doc, {
      startY: 40,
      head: [['Metric', 'Value Detail']],
      body: [
        ['Total Transactions', `${data.summary.totalTransactions} Sales`],
        ['Total Revenue', `TK ${data.summary.totalRevenue.toLocaleString()}`],
        [
          'Average Transaction Value',
          `TK ${data.summary.averageSale.toLocaleString()}`,
        ],
        ['Highest Single Sale', `TK ${data.summary.maxSale.toLocaleString()}`],
        ['Lowest Single Sale', `TK ${data.summary.minSale.toLocaleString()}`],
      ],
      theme: 'grid',
      headStyles: { fillColor: [31, 41, 55] },
    })

    // 3. Payment Method Table
    doc.setFontSize(14)
    doc.text(
      'Revenue by Payment Method',
      14,
      (doc as any).lastAutoTable.finalY + 15
    )
    autoTable(doc, {
      startY: (doc as any).lastAutoTable.finalY + 20,
      head: [['Method', 'Transaction Count', 'Total Revenue (TK)']],
      body: data.byPaymentMethod.map((pm) => [
        pm.method.toUpperCase(),
        pm.count,
        pm.total.toLocaleString(),
      ]),
      headStyles: { fillColor: [59, 130, 246] },
    })

    // 4. Top Products Table
    doc.setFontSize(14)
    doc.text(
      'Top 10 Selling Products',
      14,
      (doc as any).lastAutoTable.finalY + 15
    )
    autoTable(doc, {
      startY: (doc as any).lastAutoTable.finalY + 20,
      head: [['Product Name', 'Qty Sold', 'Total Revenue (TK)']],
      body: data.topProducts
        .slice(0, 10)
        .map((p) => [
          p.name,
          p.totalQuantitySold,
          p.totalRevenue.toLocaleString(),
        ]),
      headStyles: { fillColor: [16, 185, 129] },
    })

    doc.save(`Sales_Report_${data.period.startDate}.pdf`)
    toast.success('PDF Exported Successfully')
  }

  const exportToExcel = () => {
    if (!data) return
    const wb = XLSX.utils.book_new()

    // Summary Sheet
    const summaryRows = [
      ['SALES SUMMARY', period.startDate, 'to', period.endDate],
      [],
      ['Metric', 'Value'],
      ['Total Transactions', data.summary.totalTransactions],
      ['Total Revenue', data.summary.totalRevenue],
      ['Average Sale', data.summary.averageSale],
      [],
      ['PAYMENT METHODS'],
      ['Method', 'Transactions', 'Revenue'],
      ...data.byPaymentMethod.map((pm) => [pm.method, pm.count, pm.total]),
    ]
    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.aoa_to_sheet(summaryRows),
      'Executive Summary'
    )

    // Products Sheet
    const productRows = [
      [
        'Product Name',
        'Category',
        'Quantity Sold',
        'Revenue (TK)',
        'Sale Count',
      ],
      ...data.topProducts.map((p) => [
        p.name,
        p.category,
        p.totalQuantitySold,
        p.totalRevenue,
        p.saleCount,
      ]),
    ]
    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.aoa_to_sheet(productRows),
      'Product Sales'
    )

    XLSX.writeFile(wb, `Sales_Report_${data.period.startDate}.xlsx`)
    toast.success('Excel Exported Successfully')
  }

  if (loading || !data) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
        <p className="mt-4 text-gray-500 font-medium">
          Generating Report Data...
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border shadow-sm">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">
            Sales Analytics
          </h1>
          <p className="text-gray-500 font-medium">
            Detailed performance tracking & breakdowns
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-xl border">
            <input
              type="date"
              value={dateRange.startDate}
              onChange={(e) =>
                setDateRange({ ...dateRange, startDate: e.target.value })
              }
              className="bg-transparent border-none text-sm font-bold focus:ring-0"
            />
            <span className="text-gray-400">→</span>
            <input
              type="date"
              value={dateRange.endDate}
              onChange={(e) =>
                setDateRange({ ...dateRange, endDate: e.target.value })
              }
              className="bg-transparent border-none text-sm font-bold focus:ring-0"
            />
          </div>
          <button
            onClick={exportToPDF}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-100"
          >
            <Download size={18} /> PDF
          </button>
          <button
            onClick={exportToExcel}
            className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-100"
          >
            <Download size={18} /> Excel
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          {
            label: 'Transactions',
            value: data.summary.totalTransactions,
            color: 'text-gray-900',
            bg: 'bg-white',
          },
          {
            label: 'Total Revenue',
            value: `৳${data.summary.totalRevenue.toLocaleString()}`,
            color: 'text-green-600',
            bg: 'bg-green-50',
          },
          {
            label: 'Avg Sale',
            value: `৳${data.summary.averageSale.toLocaleString()}`,
            color: 'text-blue-600',
            bg: 'bg-blue-50',
          },
          {
            label: 'Max Sale',
            value: `৳${data.summary.maxSale.toLocaleString()}`,
            color: 'text-purple-600',
            bg: 'bg-purple-50',
          },
          {
            label: 'Min Sale',
            value: `৳${data.summary.minSale.toLocaleString()}`,
            color: 'text-orange-600',
            bg: 'bg-orange-50',
          },
        ].map((stat, i) => (
          <div
            key={i}
            className={`${stat.bg} p-6 rounded-2xl border border-gray-100 shadow-sm`}
          >
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              {stat.label}
            </p>
            <p className={`text-2xl font-black mt-2 ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Payment Methods */}
        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <div className="p-6 border-b bg-gray-50/50 flex justify-between items-center">
            <h3 className="font-bold text-gray-900">Payment Breakdown</h3>
          </div>
          <div className="p-6 space-y-4">
            {data.byPaymentMethod.map((pm, i) => (
              <div
                key={i}
                className="flex justify-between items-center p-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="font-bold text-gray-900 capitalize">
                    {pm.method}
                  </p>
                  <p className="text-xs text-gray-500 font-medium">
                    {pm.count} Transactions
                  </p>
                </div>
                <p className="text-lg font-black text-gray-900">
                  ৳{pm.total.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <div className="p-6 border-b bg-gray-50/50">
            <h3 className="font-bold text-gray-900">Top Products</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-xs font-bold text-gray-400 uppercase">
                <tr>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Qty</th>
                  <th className="px-6 py-4 text-right">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {data.topProducts.slice(0, 5).map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-900">{p.name}</p>
                      <p className="text-xs text-gray-500">{p.category}</p>
                    </td>
                    <td className="px-6 py-4 font-bold text-gray-600">
                      {p.totalQuantitySold}
                    </td>
                    <td className="px-6 py-4 text-right font-black text-green-600">
                      ৳{p.totalRevenue.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
