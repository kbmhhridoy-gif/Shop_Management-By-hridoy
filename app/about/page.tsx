// 'use client';

// import { Info, Target, Users, Award, Heart, Lightbulb } from 'lucide-react';

// export default function AboutPage() {
//   const values = [
//     {
//       icon: Target,
//       title: 'Our Mission',
//       description: 'To provide businesses with powerful, easy-to-use tools that help them manage their operations efficiently and grow their business.',
//       color: 'from-blue-500 to-blue-600',
//     },
//     {
//       icon: Lightbulb,
//       title: 'Innovation',
//       description: 'We continuously innovate to bring you the latest features and technologies that make business management simpler and more effective.',
//       color: 'from-yellow-500 to-yellow-600',
//     },
//     {
//       icon: Users,
//       title: 'Customer Focus',
//       description: 'Your success is our priority. We build features based on real business needs and provide support when you need it.',
//       color: 'from-green-500 to-green-600',
//     },
//     {
//       icon: Award,
//       title: 'Excellence',
//       description: 'We strive for excellence in every aspect of our platform, from user experience to data security and system reliability.',
//       color: 'from-purple-500 to-purple-600',
//     },
//   ];

//   return (
//     <>
//       {/* Hero Section */}
//       <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-indigo-800 text-white py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
//               <Info className="w-10 h-10" />
//             </div>
//             <h1 className="text-4xl sm:text-5xl font-bold mb-6">About Us</h1>
//             <p className="text-xl text-primary-100 max-w-3xl mx-auto">
//               Learn more about our shop management system and how we help businesses succeed
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Main Content */}
//       <section className="py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="max-w-3xl mx-auto">
//             <div className="prose prose-lg max-w-none">
//               <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
//               <p className="text-gray-600 mb-6 text-lg leading-relaxed">
//                 Shop Management System was created to solve the challenges that modern businesses face
//                 when managing their operations. We understand that running a shop involves juggling
//                 multiple tasks - from tracking inventory to managing sales, employees, and finances.
//               </p>
//               <p className="text-gray-600 mb-6 text-lg leading-relaxed">
//                 Our platform brings all these functions together in one easy-to-use system, allowing
//                 business owners to focus on what matters most - growing their business. With real-time
//                 data, comprehensive reports, and intuitive interfaces, we make business management
//                 accessible to everyone.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Values Section */}
//       <section className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
//               Our Values
//             </h2>
//             <p className="text-xl text-gray-600">
//               What drives us every day
//             </p>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {values.map((value, index) => {
//               const Icon = value.icon;
//               return (
//                 <div
//                   key={index}
//                   className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all"
//                 >
//                   <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mb-4`}>
//                     <Icon className="w-8 h-8 text-white" />
//                   </div>
//                   <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
//                   <p className="text-gray-600">{value.description}</p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Features Highlight */}
//       <section className="py-20 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
//               What We Offer
//             </h2>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div className="bg-white rounded-xl p-8 shadow-lg">
//               <h3 className="text-2xl font-bold text-gray-900 mb-4">Complete Solution</h3>
//               <p className="text-gray-600">
//                 Everything you need to manage your shop in one integrated platform.
//                 No need for multiple tools or complex integrations.
//               </p>
//             </div>
//             <div className="bg-white rounded-xl p-8 shadow-lg">
//               <h3 className="text-2xl font-bold text-gray-900 mb-4">Easy to Use</h3>
//               <p className="text-gray-600">
//                 Intuitive interface designed for users of all technical levels.
//                 Get started quickly and manage your business with confidence.
//               </p>
//             </div>
//             <div className="bg-white rounded-xl p-8 shadow-lg">
//               <h3 className="text-2xl font-bold text-gray-900 mb-4">Always Improving</h3>
//               <p className="text-gray-600">
//                 We continuously update and improve our platform based on user feedback
//                 and industry best practices.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Contact/Support Section */}
//       <section className="py-20 bg-white">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
//             <Heart className="w-8 h-8 text-primary-600" />
//           </div>
//           <h2 className="text-3xl font-bold text-gray-900 mb-4">We're Here to Help</h2>
//           <p className="text-xl text-gray-600 mb-8">
//             Have questions or need support? We're committed to helping you succeed.
//           </p>
//           <div className="bg-gray-50 rounded-xl p-8">
//             <p className="text-gray-700 mb-4">
//               <strong>Default Login Credentials:</strong>
//             </p>
//             <div className="bg-white rounded-lg p-4 inline-block">
//               <p className="text-sm text-gray-600 font-mono">Email: admin@shop.com</p>
//               <p className="text-sm text-gray-600 font-mono">Password: admin123</p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

'use client'

import {
  Info,
  Target,
  Users,
  Award,
  Heart,
  Lightbulb,
  History,
  Zap,
  ShieldCheck,
  Globe,
  ArrowRight,
} from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description:
        'Democratizing enterprise-grade management tools for local shop owners worldwide.',
      color: 'from-blue-500 to-indigo-600',
      size: 'col-span-1 md:col-span-2',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description:
        'We don’t just follow trends; we set them with AI-driven analytics.',
      color: 'from-amber-400 to-orange-600',
      size: 'col-span-1',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Built by listening to 500+ real shop owners.',
      color: 'from-emerald-400 to-teal-600',
      size: 'col-span-1',
    },
    {
      icon: Award,
      title: 'Excellence',
      description:
        '99.9% uptime and precision data tracking are our core standards.',
      color: 'from-purple-500 to-pink-600',
      size: 'col-span-1 md:col-span-2',
    },
  ]

  return (
    <div className="bg-[#fcfcfd]">
      {/* 1. IMMERSIVE HERO SECTION */}
      <section className="relative bg-[#0f172a] text-white py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-blue-400 text-sm font-bold mb-8 animate-fade-in">
            <History className="w-4 h-4" />
            <span>ESTABLISHED 2024</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
            Everything starts <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              with a vision.
            </span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            We’re on a mission to simplify the complexities of retail
            management, turning every local shop into a data-driven powerhouse.
          </p>
        </div>
      </section>

      {/* 2. THE STORY SECTION (Asymmetric) */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-100 rounded-full z-0 opacity-50"></div>
              <h2 className="text-4xl font-black text-slate-900 mb-8 relative z-10">
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-medium">
                <p>
                  Shop Management System didn't start in a boardroom. It started
                  on the shop floor. We watched business owners struggle with
                  manual ledgers, missed stock alerts, and payroll errors that
                  cost hours of precious time.
                </p>
                <div className="p-6 bg-blue-50 border-l-4 border-blue-600 rounded-r-2xl">
                  <p className="italic text-slate-900 font-bold">
                    "We realized that if we could automate the boring stuff,
                    shop owners could focus on what they actually love: their
                    customers."
                  </p>
                </div>
                <p>
                  Today, our platform serves as the digital backbone for modern
                  retailers, combining inventory, sales, and HR into one
                  seamless interface.
                </p>
              </div>
            </div>

            <div className="relative flex justify-center">
              {/* Visual Stats "Bento" Mockup */}
              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100">
                  <Zap className="w-10 h-10 text-amber-500 mb-4" />
                  <p className="text-3xl font-black text-slate-900">2ms</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Latency
                  </p>
                </div>
                <div className="bg-[#0f172a] p-8 rounded-[2rem] shadow-xl shadow-slate-900/20 text-white mt-8">
                  <Globe className="w-10 h-10 text-blue-400 mb-4" />
                  <p className="text-3xl font-black">24/7</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Uptime
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VALUES BENTO GRID */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl font-black text-slate-900 mb-4">
                The DNA of ShopMGR
              </h2>
              <p className="text-slate-500 font-medium">
                The principles that guide every line of code we write and every
                feature we ship.
              </p>
            </div>
            <div className="hidden md:block h-[1px] flex-1 bg-slate-200 mx-10 mb-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={index}
                  className={`${value.size} bg-white rounded-[2.5rem] p-10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all border border-slate-100 group`}
                >
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:rotate-6 transition-transform`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-slate-600 text-lg leading-relaxed font-medium">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. OFFERING HIGHLIGHTS (Dark Cards) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0f172a] rounded-[3rem] p-8 md:p-16 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-[100px]"></div>

            <div className="text-center mb-16 relative z-10">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
                How we move the needle
              </h2>
              <p className="text-slate-400">
                Everything you need, nothing you don't.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative z-10">
              {[
                {
                  title: 'Complete Ecosystem',
                  desc: 'No more jumping between 5 different apps. Your sales, staff, and stock live under one roof.',
                },
                {
                  title: 'Human-First Design',
                  desc: 'Interfaces so simple your staff can learn them in under 10 minutes. No training manuals needed.',
                },
                {
                  title: 'Feedback Loop',
                  desc: 'We ship updates every 2 weeks based on direct community requests and industry shifts.',
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2rem]"
                >
                  <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 mb-6 font-black">
                    0{i + 1}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONTACT / SUPPORT (Tactile Footer) */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-rose-50 rounded-full mb-8">
              <Heart className="w-10 h-10 text-rose-500 animate-pulse" />
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-4">
              Dedicated to your success
            </h2>
            <p className="text-xl text-slate-500 font-medium">
              Our support team is ready whenever you are.
            </p>
          </div>

          <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white relative shadow-2xl overflow-hidden">
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-4 text-center md:text-left">
                <p className="text-blue-400 font-black uppercase tracking-[0.2em] text-xs">
                  Ready to test drive?
                </p>
                <h3 className="text-2xl font-bold">
                  Use our sandbox credentials to explore the full power of
                  ShopMGR.
                </h3>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 font-mono text-sm space-y-2 group hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-slate-500">EMAIL:</span>
                  <span className="text-blue-300">admin@shop.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-slate-500">PASS:</span>
                  <span className="text-blue-300">admin123</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
