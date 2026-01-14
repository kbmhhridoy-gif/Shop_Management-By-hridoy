// 'use client';

// export default function ExpensesPage() {
//   return (
//     <div className="space-y-6">
//       <h1 className="text-3xl font-bold text-gray-900">Expenses</h1>
//       <div className="bg-white rounded-lg shadow p-8 text-center">
//         <p className="text-gray-600">Expense tracking feature - Full implementation available in codebase</p>
//         <p className="text-sm text-gray-500 mt-2">API ready at /api/expenses</p>
//       </div>
//     </div>
//   );
// }

'use client'

import { useEffect, useState, useCallback } from 'react'
import { Plus, Receipt, Loader2, X, TrendingDown } from 'lucide-react'
import toast from 'react-hot-toast'

interface Expense {
  id: number
  category: string
  amount: string
  date: string
  note: string
}

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // Form State
  const [formData, setFormData] = useState({
    category: 'Utilities',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    note: '',
  })

  const fetchExpenses = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/expenses')
      const data = await res.json()
      setExpenses(data.expenses || [])
    } catch (err) {
      toast.error('Could not load expenses')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchExpenses()
  }, [fetchExpenses])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    const toastId = toast.loading('Saving expense...')

    try {
      const res = await fetch('/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        toast.success('Expense recorded!', { id: toastId })
        setShowModal(false)
        setFormData({ ...formData, amount: '', note: '' })
        fetchExpenses()
      } else {
        toast.error('Failed to save', { id: toastId })
      }
    } catch (err) {
      toast.error('Network error', { id: toastId })
    } finally {
      setSubmitting(false)
    }
  }

  const totalExpenses = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  )

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Expenses</h1>
          <p className="text-gray-500">
            Track your shop's daily outgoing costs
          </p>
        </div>
        <div className="flex gap-3">
          <div className="bg-red-50 border border-red-100 px-4 py-2 rounded-lg">
            <p className="text-[10px] uppercase font-bold text-red-400 tracking-wider">
              Total Outflow
            </p>
            <p className="text-xl font-black text-red-600">
              ৳{totalExpenses.toLocaleString()}
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-gray-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-black transition-all shadow-lg active:scale-95"
          >
            <Plus size={18} /> Add Expense
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-400 text-[10px] uppercase font-bold tracking-widest border-b">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Note</th>
              <th className="px-6 py-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr>
                <td colSpan={4} className="py-20 text-center">
                  <Loader2 className="animate-spin mx-auto text-gray-300" />
                </td>
              </tr>
            ) : expenses.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-20 text-center text-gray-400">
                  No expense records found.
                </td>
              </tr>
            ) : (
              expenses.map((ex) => (
                <tr
                  key={ex.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(ex.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">
                      {ex.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-sm italic">
                    {ex.note || '—'}
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-red-600">
                    ৳{Number(ex.amount).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ADD EXPENSE MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-red-100 text-red-600 rounded-2xl">
                <TrendingDown size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">New Expense</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase">
                    Category
                  </label>
                  <select
                    className="w-full border-b-2 border-gray-100 py-3 outline-none focus:border-red-500 transition-colors bg-transparent"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  >
                    <option>Utilities</option>
                    <option>Rent</option>
                    <option>Supplies</option>
                    <option>Marketing</option>
                    <option>Maintenance</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase">
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    className="w-full border-b-2 border-gray-100 py-3 outline-none focus:border-red-500"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">
                  Amount (৳)
                </label>
                <input
                  type="number"
                  required
                  placeholder="0.00"
                  className="w-full text-3xl font-black border-b-2 border-gray-100 py-3 outline-none focus:border-red-500"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">
                  Note / Description
                </label>
                <textarea
                  placeholder="What was this for?"
                  className="w-full border-2 border-gray-50 p-3 rounded-xl mt-1 outline-none focus:border-red-200 min-h-[100px]"
                  value={formData.note}
                  onChange={(e) =>
                    setFormData({ ...formData, note: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 shadow-lg shadow-red-100 flex justify-center items-center gap-2"
              >
                {submitting ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  'Save Expense'
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
