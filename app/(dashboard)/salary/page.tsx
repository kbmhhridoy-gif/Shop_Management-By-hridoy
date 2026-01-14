// 'use client';

// export default function SalaryPage() {
//   return (
//     <div className="space-y-6">
//       <h1 className="text-3xl font-bold text-gray-900">Salary Management</h1>
//       <div className="bg-white rounded-lg shadow p-8 text-center">
//         <p className="text-gray-600">Salary payment tracking - Full implementation available in codebase</p>
//         <p className="text-sm text-gray-500 mt-2">API ready at /api/salary-payments</p>
//       </div>
//     </div>
//   );
// }
'use client'

import { useEffect, useState, useCallback } from 'react'
import { DollarSign, Trash2, Loader2, X, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast' // 1. Import toast

interface Employee {
  id: number
  name: string
  salary: string
}

interface SalaryPayment {
  id: number
  employee_name: string
  month: string
  amount: string
  status: string
  payment_date: string
}

export default function SalaryPage() {
  const [payments, setPayments] = useState<SalaryPayment[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const [selectedEmp, setSelectedEmp] = useState('')
  const [payAmount, setPayAmount] = useState('')
  const [payMonth, setPayMonth] = useState(new Date().toISOString().slice(0, 7))

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const [payRes, empRes] = await Promise.all([
        fetch('/api/salary-payments'),
        fetch('/api/employees'),
      ])
      const payData = await payRes.json()
      const empData = await empRes.json()

      setPayments(payData.payments || [])
      setEmployees(empData.employees || [])
    } catch (err) {
      toast.error('Failed to load data') // Toast for errors
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handlePaySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    // 2. Use toast.promise for a better loading experience
    const loadingToast = toast.loading('Processing payment...')

    try {
      const res = await fetch('/api/salary-payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employee_id: selectedEmp,
          month: payMonth,
          amount: payAmount,
          note: `Salary for ${payMonth}`,
        }),
      })

      if (res.ok) {
        toast.success('Payment Successful!', { id: loadingToast }) // Update loading toast to success
        setShowModal(false)
        fetchData()
        // Reset form
        setSelectedEmp('')
        setPayAmount('')
      } else {
        const errorData = await res.json()
        toast.error(errorData.error || 'Payment failed', { id: loadingToast })
      }
    } catch (err) {
      toast.error('Network error occurred', { id: loadingToast })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Salary Management</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 shadow-lg transition-all active:scale-95"
        >
          <DollarSign size={18} /> Pay Salary
        </button>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-400 text-[10px] uppercase font-bold tracking-widest">
            <tr>
              <th className="px-6 py-4">Employee</th>
              <th className="px-6 py-4">Month</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr>
                <td colSpan={5} className="text-center py-10">
                  <Loader2 className="animate-spin mx-auto text-gray-400" />
                </td>
              </tr>
            ) : (
              payments.map((pay) => (
                <tr key={pay.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-900">
                    {pay.employee_name}
                  </td>
                  <td className="px-6 py-4 text-gray-500">{pay.month}</td>
                  <td className="px-6 py-4 font-bold">
                    ৳{Number(pay.amount).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded-md font-bold text-xs border border-green-100">
                      <CheckCircle size={14} /> PAID
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-gray-400 text-sm">
                    {new Date(pay.payment_date).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* PAY SALARY MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              Process Payment
            </h2>

            <form onSubmit={handlePaySubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">
                  Select Employee
                </label>
                <select
                  required
                  className="w-full border border-gray-200 p-3 rounded-xl bg-gray-50 mt-1 outline-none focus:ring-2 focus:ring-green-500 transition-all cursor-pointer"
                  value={selectedEmp}
                  onChange={(e) => {
                    setSelectedEmp(e.target.value)
                    const emp = employees.find(
                      (ev) => ev.id === parseInt(e.target.value)
                    )
                    if (emp) setPayAmount(emp.salary)
                  }}
                >
                  <option value="">Choose Employee...</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase">
                    Month
                  </label>
                  <input
                    type="month"
                    required
                    className="w-full border border-gray-200 p-3 rounded-xl mt-1 focus:ring-2 focus:ring-green-500 outline-none"
                    value={payMonth}
                    onChange={(e) => setPayMonth(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase">
                    Amount (৳)
                  </label>
                  <input
                    type="number"
                    required
                    className="w-full border border-gray-200 p-3 rounded-xl mt-1 font-bold focus:ring-2 focus:ring-green-500 outline-none"
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 disabled:bg-gray-300 transition-all flex justify-center items-center gap-2 shadow-lg shadow-green-100"
              >
                {submitting ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  'Confirm Payment'
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
