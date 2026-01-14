// 'use client'

// import { useEffect, useState } from 'react'
// import Link from 'next/link'
// import {
//   ShoppingCart,
//   Package,
//   TrendingUp,
//   Users,
//   DollarSign,
//   BarChart3,
//   ArrowRight,
//   CheckCircle,
//   Shield,
//   Zap,
//   Target,
// } from 'lucide-react'

// export default function HomePage() {
//   const [stats, setStats] = useState<any>(null)

//   useEffect(() => {
//     // Fetch quick stats if user is logged in
//     const fetchStats = async () => {
//       try {
//         const res = await fetch(
//           '/api/dashboard?startDate=' +
//             new Date(new Date().setDate(1)).toISOString().split('T')[0] +
//             '&endDate=' +
//             new Date().toISOString().split('T')[0]
//         )
//         if (res.ok) {
//           const data = await res.json()
//           setStats(data.summary)
//         }
//       } catch (error) {
//         // Not logged in or error, that's okay
//       }
//     }
//     fetchStats()
//   }, [])

//   const features = [
//     {
//       icon: Package,
//       title: 'Inventory Management',
//       description:
//         'Track products, stock levels, and manage your inventory efficiently.',
//       color: 'from-blue-500 to-blue-600',
//     },
//     {
//       icon: ShoppingCart,
//       title: 'Sales Tracking',
//       description:
//         'Record sales, track revenue, and analyze your business performance.',
//       color: 'from-green-500 to-green-600',
//     },
//     {
//       icon: Users,
//       title: 'Employee Management',
//       description:
//         'Manage employees, track salaries, and handle payroll seamlessly.',
//       color: 'from-purple-500 to-purple-600',
//     },
//     {
//       icon: DollarSign,
//       title: 'Financial Tracking',
//       description:
//         'Monitor expenses, deposits, and generate comprehensive financial reports.',
//       color: 'from-orange-500 to-orange-600',
//     },
//     {
//       icon: BarChart3,
//       title: 'Analytics & Reports',
//       description:
//         'Get insights with detailed reports and analytics for better decision making.',
//       color: 'from-pink-500 to-pink-600',
//     },
//     {
//       icon: TrendingUp,
//       title: 'Profit & Loss',
//       description:
//         'Track your profitability with detailed profit and loss statements.',
//       color: 'from-indigo-500 to-indigo-600',
//     },
//   ]

//   const benefits = [
//     'Real-time inventory tracking',
//     'Automated stock alerts',
//     'Comprehensive sales reports',
//     'Employee payroll management',
//     'Financial analytics dashboard',
//     'Export reports to PDF/Excel',
//   ]

//   return (
//     <div className="min-h-screen">
//       {/* Hero Section */}
//       <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-indigo-800 text-white overflow-hidden">
//         <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
//           <div className="text-center">
//             <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
//               Shop Management System
//             </h1>
//             <p className="text-xl sm:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto">
//               Complete solution for managing your shop's inventory, sales,
//               employees, and finances
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <Link
//                 href="/dashboard"
//                 className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
//               >
//                 Go to Dashboard
//                 <ArrowRight className="ml-2 w-5 h-5" />
//               </Link>
//               <Link
//                 href="/about"
//                 className="inline-flex items-center justify-center px-8 py-4 bg-primary-500/90 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-primary-400 transition-all transform hover:scale-105 border-2 border-white/20"
//               >
//                 Learn More
//                 <ArrowRight className="ml-2 w-5 h-5" />
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Quick Stats (if logged in) */}
//       {stats && (
//         <section className="bg-white py-12 border-b border-gray-200">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
//               Your Business Overview
//             </h2>
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//               <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
//                 <p className="text-sm opacity-90 mb-2">Total Revenue</p>
//                 <p className="text-2xl font-bold">
//                   ৳{stats.totalRevenue.toLocaleString()}
//                 </p>
//               </div>
//               <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
//                 <p className="text-sm opacity-90 mb-2">Net Profit</p>
//                 <p className="text-2xl font-bold">
//                   ৳{stats.profit.toLocaleString()}
//                 </p>
//               </div>
//               <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
//                 <p className="text-sm opacity-90 mb-2">Inventory Value</p>
//                 <p className="text-2xl font-bold">
//                   ৳{stats.inventoryValue.toLocaleString()}
//                 </p>
//               </div>
//               <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
//                 <p className="text-sm opacity-90 mb-2">Total Costs</p>
//                 <p className="text-2xl font-bold">
//                   ৳{stats.totalCosts.toLocaleString()}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>
//       )}

//       {/* Features Section */}
//       <section className="py-20 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
//               Powerful Features
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               Everything you need to manage your shop efficiently
//             </p>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {features.map((feature, index) => {
//               const Icon = feature.icon
//               return (
//                 <div
//                   key={index}
//                   className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2"
//                 >
//                   <div
//                     className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4`}
//                   >
//                     <Icon className="w-7 h-7 text-white" />
//                   </div>
//                   <h3 className="text-xl font-bold text-gray-900 mb-2">
//                     {feature.title}
//                   </h3>
//                   <p className="text-gray-600">{feature.description}</p>
//                 </div>
//               )
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Benefits Section */}
//       <section className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             <div>
//               <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
//                 Why Choose Our System?
//               </h2>
//               <p className="text-lg text-gray-600 mb-8">
//                 Streamline your business operations with our comprehensive shop
//                 management solution. Built for modern businesses that need
//                 efficiency and reliability.
//               </p>
//               <div className="space-y-4">
//                 {benefits.map((benefit, index) => (
//                   <div key={index} className="flex items-center space-x-3">
//                     <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
//                     <span className="text-gray-700 text-lg">{benefit}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//             <div className="grid grid-cols-2 gap-6">
//               <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white">
//                 <Shield className="w-12 h-12 mb-4 opacity-90" />
//                 <h3 className="text-xl font-bold mb-2">Secure</h3>
//                 <p className="opacity-90">
//                   Your data is protected with enterprise-grade security
//                 </p>
//               </div>
//               <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-8 text-white">
//                 <Zap className="w-12 h-12 mb-4 opacity-90" />
//                 <h3 className="text-xl font-bold mb-2">Fast</h3>
//                 <p className="opacity-90">
//                   Lightning-fast performance for all your operations
//                 </p>
//               </div>
//               <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-8 text-white">
//                 <Target className="w-12 h-12 mb-4 opacity-90" />
//                 <h3 className="text-xl font-bold mb-2">Accurate</h3>
//                 <p className="opacity-90">
//                   Precise tracking and reporting for better decisions
//                 </p>
//               </div>
//               <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-white">
//                 <TrendingUp className="w-12 h-12 mb-4 opacity-90" />
//                 <h3 className="text-xl font-bold mb-2">Scalable</h3>
//                 <p className="opacity-90">Grows with your business needs</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 bg-gradient-to-r from-primary-600 to-indigo-700 text-white">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h2 className="text-3xl sm:text-4xl font-bold mb-6">
//             Ready to Transform Your Business?
//           </h2>
//           <p className="text-xl text-primary-100 mb-8">
//             Start managing your shop more efficiently today
//           </p>
//           <Link
//             href="/dashboard"
//             className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
//           >
//             Get Started
//             <ArrowRight className="ml-2 w-5 h-5" />
//           </Link>
//         </div>
//       </section>
//     </div>
//   )
// }

'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  ShoppingCart,
  Package,
  TrendingUp,
  Users,
  DollarSign,
  BarChart3,
  ArrowRight,
  CheckCircle,
  Shield,
  Zap,
  Target,
  Sparkles,
  Layers,
  MousePointer2,
} from 'lucide-react'

export default function HomePage() {
  const [stats, setStats] = useState<any>(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(
          '/api/dashboard?startDate=' +
            new Date(new Date().setDate(1)).toISOString().split('T')[0] +
            '&endDate=' +
            new Date().toISOString().split('T')[0]
        )
        if (res.ok) {
          const data = await res.json()
          setStats(data.summary)
        }
      } catch (error) {
        // Not logged in or error
      }
    }
    fetchStats()
  }, [])

  const features = [
    {
      icon: Package,
      title: 'Inventory Management',
      description:
        'Track products, stock levels, and manage your inventory efficiently with real-time sync.',
      color: 'from-blue-500 to-indigo-600',
      shadow: 'shadow-blue-500/20',
    },
    {
      icon: ShoppingCart,
      title: 'Sales Tracking',
      description:
        'Record sales, track revenue, and analyze your business performance in a single tap.',
      color: 'from-emerald-500 to-teal-600',
      shadow: 'shadow-emerald-500/20',
    },
    {
      icon: Users,
      title: 'Employee Hub',
      description:
        'Manage employees, track salaries, and handle payroll with high-precision security.',
      color: 'from-purple-500 to-fuchsia-600',
      shadow: 'shadow-purple-500/20',
    },
    {
      icon: DollarSign,
      title: 'Financial Tracking',
      description:
        'Monitor expenses, deposits, and generate comprehensive automated financial reports.',
      color: 'from-orange-500 to-amber-600',
      shadow: 'shadow-orange-500/20',
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insight',
      description:
        'Get deep insights with detailed reports and predictive analytics for smarter growth.',
      color: 'from-pink-500 to-rose-600',
      shadow: 'shadow-pink-500/20',
    },
    {
      icon: TrendingUp,
      title: 'Profit & Loss',
      description:
        'Visualize your profitability with detailed visual profit and loss statements.',
      color: 'from-indigo-500 to-blue-600',
      shadow: 'shadow-indigo-500/20',
    },
  ]

  const benefits = [
    'Real-time cloud inventory tracking',
    'AI-driven automated stock alerts',
    'Comprehensive multi-channel reports',
    'Secure employee payroll encryption',
    'Interactive financial dashboards',
    'One-click Export to PDF/Excel',
  ]

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-[#0f172a] text-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse delay-700"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 text-left space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-blue-400 text-sm font-medium animate-bounce-slow">
                <Sparkles className="w-4 h-4" />
                <span>Smart Retail Management v2.0</span>
              </div>
              <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-tight">
                Scale Your <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
                  Business Faster.
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-400 max-w-xl leading-relaxed">
                The most intuitive shop management system designed for modern
                retailers. Sync inventory, manage employees, and track finances
                in real-time.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/dashboard"
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-blue-600 font-bold rounded-2xl hover:bg-blue-500 transition-all shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)]"
                >
                  Get Started Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white/5 backdrop-blur-md text-white font-bold rounded-2xl hover:bg-white/10 transition-all border border-white/10"
                >
                  View Features
                </Link>
              </div>
            </div>

            {/* Floating Visual Elements */}
            <div className="lg:w-1/2 relative hidden lg:block">
              <div className="relative z-10 bg-gradient-to-tr from-slate-800 to-slate-900 border border-white/10 rounded-3xl p-4 shadow-2xl animate-float">
                <div className="rounded-2xl overflow-hidden border border-white/5">
                  <div className="h-8 bg-white/5 flex items-center px-4 gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
                  </div>
                  <div className="p-8 bg-slate-900/50 min-h-[300px] flex items-center justify-center">
                    <BarChart3 className="w-24 h-24 text-blue-500/20" />
                  </div>
                </div>
              </div>
              {/* Accents */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-500 rounded-full blur-[80px] opacity-30"></div>
              <div className="absolute -bottom-10 -left-10 p-6 bg-emerald-500/10 backdrop-blur-xl border border-emerald-500/20 rounded-2xl animate-float-delayed">
                <TrendingUp className="text-emerald-400 w-10 h-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats (Modernized) */}
      {stats && (
        <section className="relative -mt-16 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                label: 'Revenue',
                value: stats.totalRevenue,
                icon: DollarSign,
                color: 'text-blue-500',
                bg: 'bg-blue-50',
              },
              {
                label: 'Profit',
                value: stats.profit,
                icon: TrendingUp,
                color: 'text-emerald-500',
                bg: 'bg-emerald-50',
              },
              {
                label: 'Inventory',
                value: stats.inventoryValue,
                icon: Package,
                color: 'text-purple-500',
                bg: 'bg-purple-50',
              },
              {
                label: 'Costs',
                value: stats.totalCosts,
                icon: Target,
                color: 'text-rose-500',
                bg: 'bg-rose-50',
              },
            ].map((s, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 group hover:border-blue-500/30 transition-all"
              >
                <div
                  className={`${s.bg} w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <s.icon className={`w-6 h-6 ${s.color}`} />
                </div>
                <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">
                  {s.label}
                </p>
                <p className="text-3xl font-black text-slate-900 mt-1">
                  ৳{s.value.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6">
              Full-Stack Shop Intelligence
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">
              We provide a complete ecosystem to run your retail empire without
              the stress of manual tracking.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, index) => {
              const Icon = f.icon
              return (
                <div
                  key={index}
                  className={`bg-white rounded-[2rem] p-10 border border-slate-100 shadow-sm hover:shadow-2xl transition-all group ${f.shadow}`}
                >
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${f.color} rounded-2xl flex items-center justify-center mb-8 shadow-lg transform group-hover:rotate-6 transition-transform`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4">
                    {f.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed font-medium">
                    {f.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits / Why Choose Us (Tactile Design) */}
      <section className="py-32 bg-[#0f172a] text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl sm:text-6xl font-black tracking-tight">
                Enterprise Power, <br />
                <span className="text-blue-500">Startup Simplicity.</span>
              </h2>
              <p className="text-xl text-slate-400 font-medium leading-relaxed">
                Ditch the spreadsheets. Our solution is built for modern
                businesses that prioritize efficiency, data security, and
                lightning-fast scaling.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-2xl"
                  >
                    <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    <span className="text-slate-300 font-bold text-sm uppercase tracking-wide">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: Shield,
                  title: 'Secure',
                  desc: 'Enterprise Encryption',
                  color: 'from-blue-600 to-indigo-700',
                },
                {
                  icon: Zap,
                  title: 'Fast',
                  desc: 'Low Latency Sync',
                  color: 'from-amber-500 to-orange-600',
                },
                {
                  icon: Target,
                  title: 'Accurate',
                  desc: 'Precise Reporting',
                  color: 'from-emerald-600 to-teal-700',
                },
                {
                  icon: Layers,
                  title: 'Modular',
                  desc: 'Scales with you',
                  color: 'from-rose-600 to-pink-700',
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`bg-gradient-to-br ${item.color} rounded-3xl p-8 transform hover:scale-105 transition-transform cursor-pointer`}
                >
                  <item.icon className="w-10 h-10 mb-4 text-white opacity-80" />
                  <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                  <p className="text-xs font-bold opacity-70 uppercase tracking-widest">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section (Modern Terminal Aesthetic) */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-600 rounded-[3rem] p-12 sm:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-500/40">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <MousePointer2 className="w-64 h-64 rotate-12" />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl sm:text-6xl font-black mb-8">
                Ready to own <br /> your business?
              </h2>
              <p className="text-xl text-blue-100 mb-10 max-w-xl mx-auto font-medium">
                Join 500+ shops currently using ShopMGR to dominate their local
                markets.
              </p>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center px-10 py-5 bg-white text-blue-600 font-black text-lg rounded-2xl hover:bg-slate-50 transition-all shadow-xl"
              >
                Go to Dashboard
                <ArrowRight className="ml-2 w-6 h-6" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float 6s ease-in-out 3s infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
