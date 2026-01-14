// 'use client';

// import { useState } from 'react';
// import { FileText, Download, Calendar, DollarSign, Package, Users } from 'lucide-react';
// import jsPDF from 'jspdf';
// import autoTable from 'jspdf-autotable';
// import * as XLSX from 'xlsx';

// interface ReportOption {
//   id: string;
//   name: string;
//   description: string;
//   icon: any;
//   endpoint: string;
// }

// export default function CustomReportsPage() {
//   const [selectedReport, setSelectedReport] = useState<string>('');
//   const [dateRange, setDateRange] = useState({
//     startDate: new Date(new Date().setDate(1)).toISOString().split('T')[0],
//     endDate: new Date().toISOString().split('T')[0],
//   });
//   const [loading, setLoading] = useState(false);
//   const [reportData, setReportData] = useState<any>(null);

//   const reportOptions: ReportOption[] = [
//     {
//       id: 'sales',
//       name: 'Sales Summary',
//       description: 'Get sales data for the selected period',
//       icon: DollarSign,
//       endpoint: '/api/sales',
//     },
//     {
//       id: 'expenses',
//       name: 'Expenses Summary',
//       description: 'Get expenses data for the selected period',
//       icon: FileText,
//       endpoint: '/api/expenses',
//     },
//     {
//       id: 'deposits',
//       name: 'Deposits Summary',
//       description: 'Get deposits data for the selected period',
//       icon: DollarSign,
//       endpoint: '/api/deposits',
//     },
//     {
//       id: 'salary',
//       name: 'Salary Payments',
//       description: 'Get salary payment records',
//       icon: Users,
//       endpoint: '/api/salary-payments',
//     },
//     {
//       id: 'inventory',
//       name: 'Inventory Status',
//       description: 'Get current inventory status',
//       icon: Package,
//       endpoint: '/api/products',
//     },
//   ];

//   const fetchReportData = async () => {
//     if (!selectedReport) {
//       alert('Please select a report type');
//       return;
//     }

//     try {
//       setLoading(true);
//       const option = reportOptions.find(r => r.id === selectedReport);
//       if (!option) return;

//       let url = option.endpoint;
//       if (option.id !== 'inventory') {
//         url += `?startDate=${dateRange.startDate}&endDate=${dateRange.endDate}`;
//       }

//       const res = await fetch(url);
//       const data = await res.json();
//       setReportData({ type: selectedReport, data, option });
//     } catch (error) {
//       console.error('Failed to fetch report data:', error);
//       alert('Failed to fetch report data');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const exportToPDF = () => {
//     if (!reportData) {
//       alert('Please generate a report first');
//       return;
//     }

//     const doc = new jsPDF();
//     const option = reportOptions.find(r => r.id === reportData.type);
//     const periodText = `${new Date(dateRange.startDate).toLocaleDateString()} - ${new Date(dateRange.endDate).toLocaleDateString()}`;

//     doc.setFontSize(20);
//     doc.text(option?.name || 'Custom Report', 14, 20);
//     doc.setFontSize(12);
//     doc.setTextColor(100, 100, 100);
//     doc.text(`Period: ${periodText}`, 14, 30);
//     doc.setTextColor(0, 0, 0);

//     let yPos = 45;

//     // Generate report based on type
//     if (reportData.type === 'sales' && reportData.data.sales) {
//       doc.setFontSize(14);
//       doc.text('SALES DATA', 14, yPos);
//       yPos += 10;

//       const salesData = reportData.data.sales.slice(0, 50).map((sale: any) => [
//         new Date(sale.date).toLocaleDateString(),
//         sale.customer_name || 'Walk-in',
//         sale.payment_method,
//         `৳${parseFloat(sale.total_amount).toLocaleString()}`,
//       ]);

//       autoTable(doc, {
//         startY: yPos,
//         head: [['Date', 'Customer', 'Payment Method', 'Amount']],
//         body: salesData,
//         theme: 'striped',
//         styles: { fontSize: 8 },
//       });
//     } else if (reportData.type === 'expenses' && reportData.data.expenses) {
//       doc.setFontSize(14);
//       doc.text('EXPENSES DATA', 14, yPos);
//       yPos += 10;

//       const expensesData = reportData.data.expenses.map((exp: any) => [
//         new Date(exp.date).toLocaleDateString(),
//         exp.category,
//         `৳${parseFloat(exp.amount).toLocaleString()}`,
//         exp.note || '-',
//       ]);

//       autoTable(doc, {
//         startY: yPos,
//         head: [['Date', 'Category', 'Amount', 'Note']],
//         body: expensesData,
//         theme: 'striped',
//         styles: { fontSize: 9 },
//       });
//     } else if (reportData.type === 'deposits' && reportData.data.deposits) {
//       doc.setFontSize(14);
//       doc.text('DEPOSITS DATA', 14, yPos);
//       yPos += 10;

//       const depositsData = reportData.data.deposits.map((dep: any) => [
//         new Date(dep.date).toLocaleDateString(),
//         dep.method,
//         dep.source || '-',
//         `৳${parseFloat(dep.amount).toLocaleString()}`,
//       ]);

//       autoTable(doc, {
//         startY: yPos,
//         head: [['Date', 'Method', 'Source', 'Amount']],
//         body: depositsData,
//         theme: 'striped',
//         styles: { fontSize: 9 },
//       });
//     } else if (reportData.type === 'salary' && reportData.data.payments) {
//       doc.setFontSize(14);
//       doc.text('SALARY PAYMENTS', 14, yPos);
//       yPos += 10;

//       const salaryData = reportData.data.payments.map((pay: any) => [
//         pay.employee_name || '-',
//         pay.month,
//         new Date(pay.payment_date).toLocaleDateString(),
//         `৳${parseFloat(pay.amount).toLocaleString()}`,
//       ]);

//       autoTable(doc, {
//         startY: yPos,
//         head: [['Employee', 'Month', 'Payment Date', 'Amount']],
//         body: salaryData,
//         theme: 'striped',
//         styles: { fontSize: 9 },
//       });
//     } else if (reportData.type === 'inventory' && reportData.data.products) {
//       doc.setFontSize(14);
//       doc.text('INVENTORY STATUS', 14, yPos);
//       yPos += 10;

//       const inventoryData = reportData.data.products.slice(0, 50).map((prod: any) => [
//         prod.name,
//         prod.category || '-',
//         prod.stock_quantity.toString(),
//         `৳${parseFloat(prod.purchase_price).toLocaleString()}`,
//         `৳${parseFloat(prod.selling_price).toLocaleString()}`,
//       ]);

//       autoTable(doc, {
//         startY: yPos,
//         head: [['Product', 'Category', 'Stock', 'Purchase Price', 'Selling Price']],
//         body: inventoryData,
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

//     doc.save(`${option?.name || 'Report'}-${dateRange.startDate}-to-${dateRange.endDate}.pdf`);
//   };

//   const exportToExcel = () => {
//     if (!reportData) {
//       alert('Please generate a report first');
//       return;
//     }

//     const wb = XLSX.utils.book_new();
//     const option = reportOptions.find(r => r.id === reportData.type);

//     if (reportData.type === 'sales' && reportData.data.sales) {
//       const salesData = [
//         ['SALES REPORT'],
//         ['Period', `${dateRange.startDate} to ${dateRange.endDate}`],
//         [''],
//         ['Date', 'Customer', 'Payment Method', 'Total Amount'],
//         ...reportData.data.sales.map((sale: any) => [
//           sale.date,
//           sale.customer_name || 'Walk-in',
//           sale.payment_method,
//           parseFloat(sale.total_amount),
//         ]),
//       ];
//       const ws = XLSX.utils.aoa_to_sheet(salesData);
//       XLSX.utils.book_append_sheet(wb, ws, 'Sales');
//     } else if (reportData.type === 'expenses' && reportData.data.expenses) {
//       const expensesData = [
//         ['EXPENSES REPORT'],
//         ['Period', `${dateRange.startDate} to ${dateRange.endDate}`],
//         [''],
//         ['Date', 'Category', 'Amount', 'Note'],
//         ...reportData.data.expenses.map((exp: any) => [
//           exp.date,
//           exp.category,
//           parseFloat(exp.amount),
//           exp.note || '',
//         ]),
//       ];
//       const ws = XLSX.utils.aoa_to_sheet(expensesData);
//       XLSX.utils.book_append_sheet(wb, ws, 'Expenses');
//     } else if (reportData.type === 'deposits' && reportData.data.deposits) {
//       const depositsData = [
//         ['DEPOSITS REPORT'],
//         ['Period', `${dateRange.startDate} to ${dateRange.endDate}`],
//         [''],
//         ['Date', 'Method', 'Source', 'Amount'],
//         ...reportData.data.deposits.map((dep: any) => [
//           dep.date,
//           dep.method,
//           dep.source || '',
//           parseFloat(dep.amount),
//         ]),
//       ];
//       const ws = XLSX.utils.aoa_to_sheet(depositsData);
//       XLSX.utils.book_append_sheet(wb, ws, 'Deposits');
//     } else if (reportData.type === 'salary' && reportData.data.payments) {
//       const salaryData = [
//         ['SALARY PAYMENTS REPORT'],
//         ['Period', `${dateRange.startDate} to ${dateRange.endDate}`],
//         [''],
//         ['Employee', 'Month', 'Payment Date', 'Amount'],
//         ...reportData.data.payments.map((pay: any) => [
//           pay.employee_name || '-',
//           pay.month,
//           pay.payment_date,
//           parseFloat(pay.amount),
//         ]),
//       ];
//       const ws = XLSX.utils.aoa_to_sheet(salaryData);
//       XLSX.utils.book_append_sheet(wb, ws, 'Salary Payments');
//     } else if (reportData.type === 'inventory' && reportData.data.products) {
//       const inventoryData = [
//         ['INVENTORY REPORT'],
//         ['Generated On', new Date().toLocaleDateString()],
//         [''],
//         ['Product', 'Category', 'Stock', 'Purchase Price', 'Selling Price'],
//         ...reportData.data.products.map((prod: any) => [
//           prod.name,
//           prod.category || '-',
//           prod.stock_quantity,
//           parseFloat(prod.purchase_price),
//           parseFloat(prod.selling_price),
//         ]),
//       ];
//       const ws = XLSX.utils.aoa_to_sheet(inventoryData);
//       XLSX.utils.book_append_sheet(wb, ws, 'Inventory');
//     }

//     XLSX.writeFile(wb, `${option?.name || 'Report'}-${dateRange.startDate}-to-${dateRange.endDate}.xlsx`);
//   };

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold text-gray-900">Custom Reports</h1>
//         <p className="text-gray-600 mt-1">Generate custom reports from your data</p>
//       </div>

//       <div className="bg-white rounded-lg shadow p-6">
//         <h2 className="text-lg font-semibold text-gray-900 mb-4">Report Configuration</h2>

//         <div className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Select Report Type</label>
//             <select
//               value={selectedReport}
//               onChange={(e) => setSelectedReport(e.target.value)}
//               className="w-full px-3 py-2 border border-gray-300 rounded-lg"
//             >
//               <option value="">Choose a report type...</option>
//               {reportOptions.map((option) => {
//                 const Icon = option.icon;
//                 return (
//                   <option key={option.id} value={option.id}>
//                     {option.name} - {option.description}
//                   </option>
//                 );
//               })}
//             </select>
//           </div>

//           {selectedReport !== 'inventory' && (
//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
//                 <input
//                   type="date"
//                   value={dateRange.startDate}
//                   onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
//                 <input
//                   type="date"
//                   value={dateRange.endDate}
//                   onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg"
//                 />
//               </div>
//             </div>
//           )}

//           <button
//             onClick={fetchReportData}
//             disabled={loading || !selectedReport}
//             className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
//           >
//             {loading ? 'Generating Report...' : 'Generate Report'}
//           </button>
//         </div>
//       </div>

//       {reportData && (
//         <div className="bg-white rounded-lg shadow p-6">
//           <div className="flex items-center justify-between mb-4">
//             <h2 className="text-lg font-semibold text-gray-900">Report Generated</h2>
//             <div className="flex gap-3">
//               <button
//                 onClick={exportToPDF}
//                 className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
//               >
//                 <Download className="w-5 h-5" />
//                 PDF
//               </button>
//               <button
//                 onClick={exportToExcel}
//                 className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
//               >
//                 <Download className="w-5 h-5" />
//                 Excel
//               </button>
//             </div>
//           </div>

//           <div className="mt-4 p-4 bg-gray-50 rounded-lg">
//             <p className="text-sm text-gray-600">
//               Report type: <span className="font-semibold">{reportOptions.find(r => r.id === reportData.type)?.name}</span>
//             </p>
//             <p className="text-sm text-gray-600 mt-1">
//               Records found: <span className="font-semibold">
//                 {reportData.type === 'sales' && reportData.data.sales?.length}
//                 {reportData.type === 'expenses' && reportData.data.expenses?.length}
//                 {reportData.type === 'deposits' && reportData.data.deposits?.length}
//                 {reportData.type === 'salary' && reportData.data.payments?.length}
//                 {reportData.type === 'inventory' && reportData.data.products?.length}
//               </span>
//             </p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

'use client'

import { useState } from 'react'
import {
  FileText,
  Download,
  Calendar,
  DollarSign,
  Package,
  Users,
  RefreshCcw,
} from 'lucide-react'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'

interface ReportOption {
  id: string
  name: string
  description: string
  icon: any
  endpoint: string
}

export default function CustomReportsPage() {
  const [selectedReport, setSelectedReport] = useState<string>('')
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().setDate(1)).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  })
  const [loading, setLoading] = useState(false)
  const [reportData, setReportData] = useState<any>(null)

  const reportOptions: ReportOption[] = [
    {
      id: 'sales',
      name: 'Sales Summary',
      description: 'Get sales data for the selected period',
      icon: DollarSign,
      endpoint: '/api/sales',
    },
    {
      id: 'expenses',
      name: 'Expenses Summary',
      description: 'Get expenses data for the selected period',
      icon: FileText,
      endpoint: '/api/expenses',
    },
    {
      id: 'deposits',
      name: 'Deposits Summary',
      description: 'Get deposits data for the selected period',
      icon: DollarSign,
      endpoint: '/api/deposits',
    },
    {
      id: 'salary',
      name: 'Salary Payments',
      description: 'Get salary payment records',
      icon: Users,
      endpoint: '/api/salary-payments',
    },
    {
      id: 'inventory',
      name: 'Inventory Status',
      description: 'Get current inventory status',
      icon: Package,
      endpoint: '/api/products',
    },
  ]

  const fetchReportData = async () => {
    if (!selectedReport) {
      alert('Please select a report type')
      return
    }

    try {
      setLoading(true)
      const option = reportOptions.find((r) => r.id === selectedReport)
      if (!option) return

      let url = option.endpoint
      if (option.id !== 'inventory') {
        url += `?startDate=${dateRange.startDate}&endDate=${dateRange.endDate}`
      }

      const res = await fetch(url)
      const data = await res.json()
      setReportData({ type: selectedReport, data, option })
    } catch (error) {
      console.error('Failed to fetch report data:', error)
      alert('Failed to fetch report data')
    } finally {
      setLoading(false)
    }
  }

  const exportToPDF = () => {
    if (!reportData) return

    const doc = new jsPDF()
    const option = reportOptions.find((r) => r.id === reportData.type)
    const today = new Date().toLocaleDateString()

    // Header Branding
    doc.setFillColor(31, 41, 55)
    doc.rect(0, 0, 210, 30, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(18)
    doc.text(option?.name.toUpperCase() || 'REPORT', 14, 18)
    doc.setFontSize(9)
    doc.text(
      `Generated: ${today} | Period: ${dateRange.startDate} to ${dateRange.endDate}`,
      14,
      25
    )

    let yPos = 40

    // Report Generation Logic
    if (reportData.type === 'sales' && reportData.data.sales) {
      const body = reportData.data.sales.map((sale: any) => [
        new Date(sale.date).toLocaleDateString(),
        sale.customer_name || 'Walk-in',
        sale.payment_method,
        `TK ${parseFloat(sale.total_amount).toLocaleString()}`,
      ])
      autoTable(doc, {
        startY: yPos,
        head: [['Date', 'Customer', 'Method', 'Amount']],
        body,
        theme: 'striped',
        headStyles: { fillColor: [31, 41, 55] },
      })
    } else if (reportData.type === 'inventory' && reportData.data.products) {
      const body = reportData.data.products.map((prod: any) => [
        prod.name,
        prod.category || '-',
        prod.stock_quantity.toLocaleString(),
        `TK ${parseFloat(prod.purchase_price).toLocaleString()}`,
        `TK ${parseFloat(prod.selling_price).toLocaleString()}`,
      ])
      autoTable(doc, {
        startY: yPos,
        head: [['Product', 'Category', 'Stock', 'Purchase', 'Selling']],
        body,
        theme: 'striped',
        headStyles: { fillColor: [31, 41, 55] },
      })
    } else if (reportData.type === 'expenses' && reportData.data.expenses) {
      const body = reportData.data.expenses.map((exp: any) => [
        new Date(exp.date).toLocaleDateString(),
        exp.category,
        `TK ${parseFloat(exp.amount).toLocaleString()}`,
        exp.note || '-',
      ])
      autoTable(doc, {
        startY: yPos,
        head: [['Date', 'Category', 'Amount', 'Note']],
        body,
        theme: 'striped',
        headStyles: { fillColor: [31, 41, 55] },
      })
    } else if (reportData.type === 'deposits' && reportData.data.deposits) {
      const body = reportData.data.deposits.map((dep: any) => [
        new Date(dep.date).toLocaleDateString(),
        dep.method,
        `TK ${parseFloat(dep.amount).toLocaleString()}`,
        dep.source || '-',
      ])
      autoTable(doc, {
        startY: yPos,
        head: [['Date', 'Method', 'Amount', 'Source']],
        body,
        theme: 'striped',
        headStyles: { fillColor: [31, 41, 55] },
      })
    }

    doc.save(`${selectedReport}_report_${dateRange.startDate}.pdf`)
  }

  const exportToExcel = () => {
    if (!reportData) return
    const wb = XLSX.utils.book_new()
    let wsData: any[] = []

    if (reportData.type === 'sales') {
      wsData = reportData.data.sales.map((item: any) => ({
        Date: item.date,
        Customer: item.customer_name || 'Walk-in',
        Method: item.payment_method,
        Amount: parseFloat(item.total_amount), // Numeric
      }))
    } else if (reportData.type === 'inventory') {
      wsData = reportData.data.products.map((item: any) => ({
        Name: item.name,
        Category: item.category,
        Stock: item.stock_quantity,
        'Purchase Price': parseFloat(item.purchase_price), // Numeric
        'Selling Price': parseFloat(item.selling_price), // Numeric
      }))
    } else if (reportData.type === 'expenses') {
      wsData = reportData.data.expenses.map((item: any) => ({
        Date: item.date,
        Category: item.category,
        Amount: parseFloat(item.amount),
        Note: item.note,
      }))
    } else if (reportData.type === 'deposits') {
      wsData = reportData.data.deposits.map((item: any) => ({
        Date: item.date,
        Method: item.method,
        Amount: parseFloat(item.amount),
        Source: item.source,
      }))
    }

    const ws = XLSX.utils.json_to_sheet(wsData)
    XLSX.utils.book_append_sheet(wb, ws, 'Report Data')
    XLSX.writeFile(wb, `${selectedReport}_analysis.xlsx`)
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <div className="border-b pb-4">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">
          Custom Reports
        </h1>
        <p className="text-gray-500 mt-1">
          Generate and export business intelligence data.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Config Panel */}
        <div className="md:col-span-1 space-y-6 bg-gray-50 p-6 rounded-2xl border border-gray-200">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
              Report Type
            </label>
            <select
              value={selectedReport}
              onChange={(e) => setSelectedReport(e.target.value)}
              className="w-full p-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Type...</option>
              {reportOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.name}
                </option>
              ))}
            </select>
          </div>

          {selectedReport !== 'inventory' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={dateRange.startDate}
                  onChange={(e) =>
                    setDateRange({ ...dateRange, startDate: e.target.value })
                  }
                  className="w-full p-3 bg-white border border-gray-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  value={dateRange.endDate}
                  onChange={(e) =>
                    setDateRange({ ...dateRange, endDate: e.target.value })
                  }
                  className="w-full p-3 bg-white border border-gray-300 rounded-xl"
                />
              </div>
            </div>
          )}

          <button
            onClick={fetchReportData}
            disabled={loading || !selectedReport}
            className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:bg-gray-400 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
          >
            {loading ? (
              <RefreshCcw className="animate-spin" size={18} />
            ) : (
              'Generate Report'
            )}
          </button>
        </div>

        {/* Results Panel */}
        <div className="md:col-span-2 space-y-6">
          {!reportData ? (
            <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center">
              <FileText size={48} className="text-gray-300 mb-4" />
              <p className="text-gray-500 font-medium">
                Configure and generate a report to see data here.
              </p>
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <div>
                  <h3 className="font-bold text-gray-900">
                    {reportData.option.name}
                  </h3>
                  <p className="text-xs text-gray-500">Ready for export</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={exportToPDF}
                    className="flex items-center gap-2 px-4 py-2 bg-rose-600 text-white rounded-lg text-sm font-bold hover:bg-rose-700"
                  >
                    <Download size={16} /> PDF
                  </button>
                  <button
                    onClick={exportToExcel}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold hover:bg-emerald-700"
                  >
                    <Download size={16} /> Excel
                  </button>
                </div>
              </div>

              <div className="p-12 text-center">
                <div className="inline-flex p-4 bg-blue-50 text-blue-600 rounded-full mb-4">
                  <Package size={32} />
                </div>
                <h4 className="text-xl font-bold text-gray-900">
                  Report Ready!
                </h4>
                <p className="text-gray-500 mt-1">
                  We found record counts:
                  <span className="font-bold text-gray-900 ml-1">
                    {reportData.data.sales?.length ||
                      reportData.data.products?.length ||
                      reportData.data.expenses?.length ||
                      reportData.data.deposits?.length ||
                      0}
                  </span>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
