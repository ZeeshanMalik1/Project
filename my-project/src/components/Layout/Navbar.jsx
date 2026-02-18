import React, { useState } from 'react'
import { Search, Bell, Calendar, Plus, ChevronRight, X, UserPlus, BarChart, MessageSquarePlus } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import Addproject from '../../pages/Addproject/Addproject';
import Addclients from '../../pages/Addclients/Addclients'

const Navbar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const location = useLocation()
  
  const currentPath = location.pathname.split('/').pop()

  const getPageName = () => {
    if (!currentPath || currentPath === 'admin') return 'Overview'
    return currentPath.charAt(0).toUpperCase() + currentPath.slice(1)
  }

  const getButtonConfig = () => {
    switch (currentPath) {
      case 'projects':
        return { label: 'New Project', icon: <Plus size={16} /> }
      case 'clients':
        return { label: 'Add Client', icon: <UserPlus size={16} /> }
      case 'analytics':
        return { label: 'Add Report', icon: <BarChart size={16} /> }
      case 'testimonials':
        return { label: 'Add Testimonial', icon: <MessageSquarePlus size={16} /> }
      default:
        return { label: 'New Action', icon: <Plus size={16} /> }
    }
  }

  const renderModalContent = () => {
    switch (currentPath) {
      case 'projects':
        return <Addproject />
      case 'clients':
        return <Addclients />
      case 'analytics':
        return <div className="text-center py-10 dark:text-white">Add Analytics Form Coming Soon...</div>
      case 'testimonials':
        return <div className="text-center py-10 dark:text-white">Add Testimonial Form Coming Soon...</div>
      default:
        return <div className="text-center py-10 dark:text-white">Select a category to add items.</div>
    }
  }

  const buttonConfig = getButtonConfig()

  return (
    <>
      <header className="h-20 px-8 flex items-center justify-between shrink-0 transition-all duration-300 shadow-sm dark:shadow-slate-300">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-slate-400 font-medium">Dashboard</span>
          <ChevronRight size={14} className="text-slate-300" />
          <span className="text-slate-800 dark:text-black font-bold tracking-tight">
            {getPageName()}
          </span>
        </div>

        <div className="flex-1 max-w-md mx-8">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
            <input 
              type="text" 
              placeholder="Search operations..." 
              className="w-full pl-10 pr-16 py-2 bg-slate-50 dark:bg-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 text-slate-900 dark:text-white transition-all outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-900 rounded-lg transition-all cursor-pointer">
              <Bell size={20} />
              <span className="absolute top-2 right-2.5 h-2 w-2 bg-red-500 border-2 border-white dark:border-slate-950 rounded-full"></span>
            </button>
            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-900 rounded-lg transition-all cursor-pointer">
              <Calendar size={20} />
            </button>
          </div>

          <div className="h-8 w-px bg-slate-200 dark:bg-slate-800"></div>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-xl text-xs font-bold text-white hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 dark:shadow-none active:scale-95 cursor-pointer"
          >
            {buttonConfig.icon}
            {buttonConfig.label}
          </button>
        </div>
      </header>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center p-4 z-50">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          ></div>
          
          <div className="relative z-10 bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl p-8 transition-colors duration-300 no-scrollbar">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute right-6 top-6 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
            
            {/* Renders content based on the path */}
            {renderModalContent()}
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar