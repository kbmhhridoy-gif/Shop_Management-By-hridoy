// 'use client'

// import { useState } from 'react'
// import { useRouter } from 'next/navigation'
// import { Lock, Mail, ShoppingBag, CheckCircle, Sparkles } from 'lucide-react'

// export default function LoginPage() {
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [error, setError] = useState('')
//   const [success, setSuccess] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const router = useRouter()

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setError('')
//     setSuccess(false)
//     setLoading(true)

//     try {
//       const res = await fetch('/api/auth/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       })

//       if (!res.ok) {
//         const errorData = await res
//           .json()
//           .catch(() => ({ error: 'Login failed' }))
//         setError(errorData.error || 'Login failed')
//         setLoading(false)
//         return
//       }

//       const data = await res.json()

//       // Show success message
//       setSuccess(true)
//       setLoading(false)

//       // Redirect to home after showing success message
//       setTimeout(() => {
//         window.location.href = '/home'
//       }, 1500)
//     } catch (err) {
//       console.error('Login error:', err)
//       setError('Network error. Please check your connection and try again.')
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4 py-12">
//       {/* Animated background elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
//         <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
//         <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
//       </div>

//       <div className="max-w-md w-full relative z-10">
//         <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-10 border border-white/20">
//           {/* Success Message */}
//           {success && (
//             <div className="mb-6 animate-fade-in">
//               <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 flex items-center gap-3">
//                 <div className="flex-shrink-0">
//                   <CheckCircle className="w-6 h-6 text-green-600" />
//                 </div>
//                 <div className="flex-1">
//                   <p className="text-green-800 font-semibold text-lg">
//                     Login Successfully!
//                   </p>
//                   <p className="text-green-600 text-sm">
//                     Redirecting to home page...
//                   </p>
//                 </div>
//               </div>
//             </div>
//           )}

//           <div className="text-center mb-8">
//             <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-600 to-indigo-600 rounded-2xl mb-4 shadow-lg transform hover:scale-105 transition-transform">
//               <ShoppingBag className="w-10 h-10 text-white" />
//             </div>
//             <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent mb-2">
//               Shop Management
//             </h1>
//             <p className="text-gray-600 mt-2 flex items-center justify-center gap-2">
//               <Sparkles className="w-4 h-4 text-primary-500" />
//               Sign in to your account
//             </p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             {error && (
//               <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm animate-shake">
//                 <div className="flex items-center gap-2">
//                   <span className="font-semibold">⚠️</span>
//                   <span>{error}</span>
//                 </div>
//               </div>
//             )}

//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-2">
//                 Email Address
//               </label>
//               <div className="relative group">
//                 <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-gray-50 focus:bg-white"
//                   placeholder="admin@shop.com"
//                   required
//                   disabled={loading || success}
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-2">
//                 Password
//               </label>
//               <div className="relative group">
//                 <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
//                 <input
//                   type="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-gray-50 focus:bg-white"
//                   placeholder="••••••••"
//                   required
//                   disabled={loading || success}
//                 />
//               </div>
//             </div>

//             <button
//               type="submit"
//               disabled={loading || success}
//               className="w-full bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-700 hover:to-indigo-700 text-white font-semibold py-3.5 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl"
//             >
//               {loading ? (
//                 <span className="flex items-center justify-center gap-2">
//                   <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
//                   Signing in...
//                 </span>
//               ) : success ? (
//                 <span className="flex items-center justify-center gap-2">
//                   <CheckCircle className="w-5 h-5" />
//                   Success!
//                 </span>
//               ) : (
//                 'Sign In'
//               )}
//             </button>
//           </form>

//           <div className="mt-8 text-center">
//             <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
//               <p className="text-sm font-semibold text-gray-700 mb-2">
//                 Default Credentials
//               </p>
//               <div className="flex flex-col gap-1">
//                 <p className="font-mono text-xs text-gray-600">
//                   <span className="font-semibold">Email:</span> admin@shop.com
//                 </p>
//                 <p className="font-mono text-xs text-gray-600">
//                   <span className="font-semibold">Password:</span> admin123
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes blob {
//           0%,
//           100% {
//             transform: translate(0px, 0px) scale(1);
//           }
//           33% {
//             transform: translate(30px, -50px) scale(1.1);
//           }
//           66% {
//             transform: translate(-20px, 20px) scale(0.9);
//           }
//         }
//         .animate-blob {
//           animation: blob 7s infinite;
//         }
//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }
//         .animation-delay-4000 {
//           animation-delay: 4s;
//         }
//         @keyframes fade-in {
//           from {
//             opacity: 0;
//             transform: translateY(-10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//         .animate-fade-in {
//           animation: fade-in 0.3s ease-out;
//         }
//         @keyframes shake {
//           0%,
//           100% {
//             transform: translateX(0);
//           }
//           25% {
//             transform: translateX(-5px);
//           }
//           75% {
//             transform: translateX(5px);
//           }
//         }
//         .animate-shake {
//           animation: shake 0.5s ease-in-out;
//         }
//       `}</style>
//     </div>
//   )
// }

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Lock,
  Mail,
  ShoppingBag,
  CheckCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Activity,
  Globe,
  Server,
  Cpu,
  Wifi,
} from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)
    setLoading(true)

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (!res.ok) {
        const errorData = await res
          .json()
          .catch(() => ({ error: 'Login failed' }))
        setError(errorData.error || 'Invalid credentials')
        setLoading(false)
        return
      }

      setSuccess(true)
      setLoading(false)

      setTimeout(() => {
        window.location.href = '/home'
      }, 1500)
    } catch (err) {
      setError('Network error. Connection failed.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-[#02040a] px-4 font-sans text-slate-200">
      {/* 1. LAYERED CYBER BACKGROUND */}
      <div className="absolute inset-0 z-0">
        {/* Deep Gradient Orbs */}
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-indigo-900/20 rounded-full blur-[160px] animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-blue-900/20 rounded-full blur-[160px] animate-pulse delay-1000"></div>

        {/* Digital Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `radial-gradient(circle, #4f46e5 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
          }}
        ></div>

        {/* Top Info Ticker */}
        <div className="absolute top-0 w-full bg-indigo-500/[0.03] border-b border-white/5 py-2 overflow-hidden whitespace-nowrap backdrop-blur-sm">
          <div className="inline-block animate-marquee uppercase text-[9px] font-bold tracking-[0.3em] text-indigo-400/60">
            Node-Alpha Connected • Proxy: Secure • AES-256 Enabled • System
            Health: 100% • ShopManager Core v2.4 • Authentication Protocol
            Active •
          </div>
          <div className="inline-block animate-marquee uppercase text-[9px] font-bold tracking-[0.3em] text-indigo-400/60">
            Node-Alpha Connected • Proxy: Secure • AES-256 Enabled • System
            Health: 100% • ShopManager Core v2.4 • Authentication Protocol
            Active •
          </div>
        </div>

        {/* Background Data Widgets (Desktop Only) */}
        <div className="hidden xl:flex absolute top-24 left-12 flex-col gap-6">
          <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl backdrop-blur-xl transition-all hover:border-indigo-500/30">
            <Cpu className="w-5 h-5 text-indigo-400 mb-2" />
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-tighter">
              Core Load
            </p>
            <p className="text-sm font-mono text-indigo-200">12.4%</p>
          </div>
          <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl backdrop-blur-xl transition-all hover:border-emerald-500/30">
            <Wifi className="w-5 h-5 text-emerald-400 mb-2" />
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-tighter">
              Network
            </p>
            <p className="text-sm font-mono text-emerald-200">Stable</p>
          </div>
        </div>
      </div>

      {/* 2. LOGIN CARD */}
      <div className="w-full max-w-[460px] relative z-10">
        <div className="bg-[#0a0c14]/80 backdrop-blur-3xl rounded-[2rem] shadow-[0_0_80px_-20px_rgba(79,70,229,0.3)] border border-white/10 p-8 md:p-12 overflow-hidden relative">
          {/* Top Decorative Line */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>

          {/* Success Overlay */}
          {success && (
            <div className="absolute inset-0 z-30 bg-[#02040a]/95 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500">
              <div className="relative">
                <div className="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-full"></div>
                <CheckCircle className="w-16 h-16 text-indigo-400 animate-bounce relative z-10" />
              </div>
              <h2 className="text-2xl font-black text-white mt-6 tracking-tighter">
                Welcome To DahBoard Dear!!..
              </h2>
              <p className="text-indigo-400/60 text-xs font-mono mt-2 uppercase tracking-widest">
                Redirecting to Secure Home...
              </p>
            </div>
          )}

          <div className="text-center mb-10">
            <div className="relative inline-flex mb-6 group">
              <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative bg-slate-900 border border-indigo-500/30 p-5 rounded-3xl shadow-2xl transform transition-all duration-500 group-hover:scale-110 group-hover:border-indigo-500">
                <ShoppingBag className="w-8 h-8 text-indigo-400" />
              </div>
            </div>

            <h1 className="text-4xl font-black tracking-tighter text-white mb-2 italic">
              SHOP<span className="text-indigo-500 not-italic">MGR</span>
            </h1>
            <div className="flex items-center justify-center gap-3">
              <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-slate-800"></div>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">
                For Manager Access
              </p>
              <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-slate-800"></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-rose-500/5 border border-rose-500/20 text-rose-400 px-4 py-3 rounded-xl text-xs flex items-center gap-3 animate-shake font-medium">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <div className="space-y-2 group">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-indigo-400">
                Identity Identifier
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/[0.02] border border-white/10 rounded-xl text-white placeholder:text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-mono text-sm"
                  placeholder="admin@shop.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2 group">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-indigo-400">
                Security Key
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/[0.02] border border-white/10 rounded-xl text-white placeholder:text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-mono text-sm"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full group relative bg-indigo-600 hover:bg-indigo-500 text-white font-black py-4 rounded-xl transition-all shadow-[0_0_30px_-5px_rgba(79,70,229,0.5)] overflow-hidden active:scale-[0.98] disabled:opacity-50"
            >
              {/* Scanline Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-scan"></div>

              <span
                className={`relative z-10 flex items-center justify-center gap-3 tracking-tighter ${
                  loading ? 'opacity-0' : 'opacity-100'
                }`}
              >
                LOGIN
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>

              {loading && (
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                </div>
              )}
            </button>
          </form>

          {/* Master Credentials UI */}
          <div className="mt-10 pt-6 border-t border-white/5">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-3 h-3 text-indigo-500" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
                Debug Override
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 font-mono text-[10px]">
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg group hover:bg-white/[0.04] transition-colors">
                <p className="text-slate-600 mb-1">USER_ID</p>
                <p className="text-indigo-300">admin@shop.com</p>
              </div>
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg group hover:bg-white/[0.04] transition-colors">
                <p className="text-slate-600 mb-1">ACCESS_PASS</p>
                <p className="text-indigo-300">admin123</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="flex items-center gap-6 text-slate-600 text-[9px] font-black uppercase tracking-[0.2em]">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div>
              ONLINE
            </div>
            <span>V2.4.0-STABLE</span>
            <div className="flex items-center gap-2">
              <Globe className="w-3 h-3" />
              GLOBAL_NET
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes scan {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-4px);
          }
          75% {
            transform: translateX(4px);
          }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .group-hover\:animate-scan {
          animation: scan 1.5s infinite;
        }
        .animate-shake {
          animation: shake 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
        }
      `}</style>
    </div>
  )
}
