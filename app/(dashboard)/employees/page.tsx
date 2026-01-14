// 'use client'

// import { useEffect, useState } from 'react'
// import { Plus, Edit, Trash2, Users } from 'lucide-react'

// export default function EmployeesPage() {
//   const [employees, setEmployees] = useState([])
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     fetchEmployees()
//   }, [])

//   const fetchEmployees = async () => {
//     try {
//       const res = await fetch('/api/employees')
//       const data = await res.json()
//       setEmployees(data.employees)
//     } catch (error) {
//       console.error('Failed to fetch employees:', error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (loading) {
//     return <div className="text-center py-12">Loading...</div>
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">
//             Employee Management
//           </h1>
//           <p className="text-gray-600 mt-1">{employees.length} employees</p>
//         </div>
//         <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
//           <Plus className="w-5 h-5" />
//           Add Employee
//         </button>
//       </div>

//       <div className="bg-white rounded-lg shadow p-8 text-center">
//         <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
//         <h3 className="text-lg font-semibold text-gray-900 mb-2">
//           Employee Management
//         </h3>
//         <p className="text-gray-600">
//           Full CRUD operations for employee management coming soon!
//         </p>
//         <p className="text-sm text-gray-500 mt-2">
//           API endpoints are ready at /api/employees
//         </p>
//       </div>
//     </div>
//   )
// }
'use client'

import { useEffect, useState, useCallback } from 'react'
import { Plus, Search, Edit, Trash2, Loader2 } from 'lucide-react'

interface Employee {
  id: number
  name: string
  email: string
  phone: string
  role: string
  salary: string
  status: string
  join_date: string
}

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  role: '',
  salary: '',
  join_date: '',
  status: 'active',
}

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [isDeleting, setIsDeleting] = useState<number | null>(null)
  const [searchInput, setSearchInput] = useState('')
  const [activeQuery, setActiveQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'active' | 'inactive'
  >('all')
  const [showModal, setShowModal] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const [formData, setFormData] = useState(emptyForm)

  // ================= FETCH LOGIC =================
  const fetchEmployees = useCallback(
    async (signal?: AbortSignal) => {
      setLoading(true)
      try {
        const params = new URLSearchParams({
          search: activeQuery,
          status: statusFilter,
        })
        const res = await fetch(`/api/employees?${params.toString()}`, {
          signal,
        })
        const data = await res.json()
        setEmployees(Array.isArray(data.employees) ? data.employees : [])
      } catch (err: any) {
        if (err.name !== 'AbortError') console.error('Fetch error:', err)
      } finally {
        setLoading(false)
      }
    },
    [activeQuery, statusFilter]
  )

  useEffect(() => {
    const controller = new AbortController()
    fetchEmployees(controller.signal)
    return () => controller.abort()
  }, [fetchEmployees])

  // ================= CRUD ACTIONS =================
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setActiveQuery(searchInput)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this employee?')) return

    setIsDeleting(id)
    try {
      const res = await fetch(`/api/employees/${id}`, { method: 'DELETE' })

      if (res.ok) {
        // Optimistic UI update
        setEmployees((prev) => prev.filter((emp) => emp.id !== id))
      } else {
        const errorData = await res.json()
        alert(`Delete failed: ${errorData.error || 'Server error'}`)
      }
    } catch (err) {
      alert('Network error. Check if the API route exists.')
    } finally {
      setIsDeleting(null)
    }
  }

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee)
    setFormData({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      role: employee.role || '',
      salary: employee.salary,
      join_date: employee.join_date ? employee.join_date.split('T')[0] : '',
      status: employee.status,
    })
    setShowModal(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const url = editingEmployee
      ? `/api/employees/${editingEmployee.id}`
      : '/api/employees'
    const method = editingEmployee ? 'PUT' : 'POST'

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setShowModal(false)
        setFormData(emptyForm)
        setEditingEmployee(null)
        fetchEmployees()
      } else {
        alert('Save failed. Check if role/join_date are mapped in your API.')
      }
    } catch (err) {
      alert('Network error')
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Staff Management</h1>
          <p className="text-sm text-gray-500">
            {employees.length} employees found
          </p>
        </div>
        <button
          onClick={() => {
            setEditingEmployee(null)
            setFormData(emptyForm)
            setShowModal(true)
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex gap-2 items-center hover:bg-blue-700 shadow-md"
        >
          <Plus size={18} /> Add Employee
        </button>
      </div>

      {/* SEARCH & FILTERS */}
      <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <form onSubmit={handleSearch} className="flex-1 flex gap-2">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-2.5 text-gray-400"
              size={20}
            />
            <input
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Search by name or role..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="bg-gray-900 text-white px-6 py-2 rounded-lg font-medium"
          >
            Search
          </button>
        </form>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="border rounded-lg px-4 py-2 bg-white outline-none cursor-pointer"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-widest border-b">
            <tr>
              <th className="px-6 py-4 font-bold">Employee</th>
              <th className="px-6 py-4 font-bold">Role</th>
              <th className="px-6 py-4 font-bold">Salary</th>
              <th className="px-6 py-4 font-bold">Status</th>
              <th className="px-6 py-4 text-right font-bold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading && employees.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-10 text-gray-400">
                  Loading...
                </td>
              </tr>
            ) : (
              employees.map((emp) => (
                <tr
                  key={emp.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">
                      {emp.name}
                    </div>
                    <div className="text-xs text-gray-500">{emp.email}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-700 font-medium">
                    {emp.role || (
                      <span className="text-red-400 italic">Not set</span>
                    )}
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-900">
                    ৳{Number(emp.salary).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                        emp.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {emp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(emp)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(emp.id)}
                        disabled={isDeleting === emp.id}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg disabled:opacity-30"
                      >
                        {isDeleting === emp.id ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <Trash2 size={16} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              {editingEmployee ? 'Edit' : 'Add'} Employee
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase">
                  Full Name
                </label>
                <input
                  required
                  className="w-full border p-2.5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Role
                  </label>
                  <input
                    required
                    className="w-full border p-2.5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Salary
                  </label>
                  <input
                    required
                    type="number"
                    className="w-full border p-2.5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.salary}
                    onChange={(e) =>
                      setFormData({ ...formData, salary: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Join Date
                  </label>
                  <input
                    required
                    type="date"
                    className="w-full border p-2.5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.join_date}
                    onChange={(e) =>
                      setFormData({ ...formData, join_date: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Status
                  </label>
                  <select
                    className="w-full border p-2.5 rounded-xl outline-none bg-white"
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase">
                  Email
                </label>
                <input
                  required
                  type="email"
                  className="w-full border p-2.5 rounded-xl outline-none"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase">
                  Phone
                </label>
                <input
                  required
                  className="w-full border p-2.5 rounded-xl outline-none"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>
              <div className="flex gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 border rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
