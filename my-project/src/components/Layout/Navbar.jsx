import React from 'react'
import { Search, Bell, Calendar, Plus, ChevronRight } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()
  
  const getPageName = () => {
    const path = location.pathname.split('/').pop()
    if (!path || path === 'admin') return 'Overview'
    return path.charAt(0).toUpperCase() + path.slice(1)
  }

  return (
    <header className="h-20 bg-white border-b border-slate-100 px-8 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-2 text-sm">
        <span className="text-slate-400 font-medium">Dashboard</span>
        <ChevronRight size={14} className="text-slate-300" />
        <span className="text-slate-800 font-bold tracking-tight">
          {getPageName()}
        </span>
      </div>

      <div className="flex-1 max-w-md mx-8">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
          <input 
            type="text" 
            placeholder="Search operations, clients, reports..." 
            className="w-full pl-10 pr-16 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 px-1.5 py-1 bg-white border border-slate-200 rounded-md text-[10px] font-bold text-slate-400 shadow-sm">
            CTRL + K
          </div>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <div className="flex items-center gap-4">
          <button className="relative p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all cursor-pointer">
            <Bell size={20} />
            <span className="absolute top-2 right-2.5 h-2 w-2 bg-red-500 border-2 border-white rounded-full"></span>
          </button>
          
          <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all cursor-pointer">
            <Calendar size={20} />
          </button>
        </div>

        <div className="h-8 w-px bg-slate-200"></div>

        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-xl text-xs font-bold text-white hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-95 cursor-pointer">
          <Plus size={16} />
          New Project
        </button>
      </div>
    </header>
  )
}

export default Navbar