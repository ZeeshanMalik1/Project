import React, { useState } from 'react'
import { Lock, Mail, LayoutDashboard, ChevronRight } from 'lucide-react'

const Signin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Logging in with:', formData)
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center py-10 px-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[90vh]">
        
        <div className="bg-indigo-600 px-10 py-8 text-center shrink-0">
          <div className="mx-auto h-14 w-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 mb-4 shadow-inner">
            <LayoutDashboard className="text-white h-7 w-7" />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Welcome back</h2>
          <p className="mt-1 text-indigo-100 text-sm font-medium">
            Sign in to access your admin dashboard
          </p>
        </div>

        <div className="px-10 py-8 overflow-y-auto custom-scrollbar">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="relative">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1 mb-2 block">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="email"
                    required
                    className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200 bg-slate-50/50"
                    placeholder="admin@switch2itech.com"
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="relative">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1 mb-2 block">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    required
                    className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200 bg-slate-50/50"
                    placeholder="••••••••"
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="group w-full flex justify-center items-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 shadow-lg shadow-indigo-100"
            >
              Log in
              <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 text-center border-t border-slate-50 pt-6">
            <p className="text-[10px] text-slate-400 tracking-[0.2em] uppercase font-bold">
              &copy; {new Date().getFullYear()} Switch2iTech
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signin