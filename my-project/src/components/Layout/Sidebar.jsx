import React from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTheme } from './ThemeContext' 
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  BarChart3, 
  MessageSquare, 
  Settings, 
  LifeBuoy, 
  LogOut,
  Sun,
  Moon
} from 'lucide-react'

const Sidebar = () => {
  const { darkMode, toggleTheme } = useTheme()

  const mainMenu = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: Briefcase, label: 'Projects', path: '/admin/projects' },
    { icon: Users, label: 'Clients', path: '/admin/clients' },
    { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
    { icon: MessageSquare, label: 'Testimonials', path: '/admin/testimonials' },
  ]

  const systemMenu = [
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
    { icon: LifeBuoy, label: 'Support', path: '/admin/support' },
  ]

  const NavItem = ({ item }) => (
    <NavLink
      to={item.path}
      end={item.path === '/admin'}
      className={({ isActive }) => 
        `relative w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 cursor-pointer group ${
          isActive 
            ? 'text-indigo-600' 
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-black'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <item.icon className={`relative z-10 h-5 w-5 transition-colors duration-300 ${isActive ? 'text-indigo-600' : ''}`} />
          <span className="relative z-10 font-medium">{item.label}</span>
          
          {isActive && (
            <motion.div 
              layoutId="indicator"
              className="absolute left-[-16px] w-1.5 h-8 bg-indigo-600 rounded-r-full" 
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
        </>
      )}
    </NavLink>
  )

  return (
    <div className="h-screen w-72 flex flex-col border-r bg-white  transition-colors duration-300 border-slate-200 dark:border-slate-800 shrink-0 overflow-hidden">
      
      <div className="p-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center space-x-3">
          <img src="/Images/Logo.png" alt="Logo" className="h-8 w-8 object-contain" />
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-black">Switch2itech</h1>
        </div>
        <button 
  type="button"
  onClick={() => {
    console.log("Current Mode:", darkMode);
    toggleTheme();
  }}
  className="relative cursor-pointer p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-400 transition-all"
>
  {darkMode ? <Sun size={18} /> : <Moon size={18} />}
</button>
      </div>

      <nav className="flex-1 px-4 py-6 overflow-y-auto no-scrollbar">
        <style dangerouslySetInnerHTML={{ __html: `
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}} />
        
        <div className="mb-8">
          <p className="px-4 mb-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            Main Menu
          </p>
          <div className="space-y-1">
            {mainMenu.map((item, index) => (
              <NavItem key={index} item={item} />
            ))}
          </div>
        </div>

        <div className="mb-8">
          <p className="px-4 mb-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            System
          </p>
          <div className="space-y-1">
            {systemMenu.map((item, index) => (
              <NavItem key={index} item={item} />
            ))}
          </div>
        </div>
      </nav>

      <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-white">
        <div className="flex items-center space-x-3">
          <div className="h-11 w-11 rounded-full border-2 border-slate-100 dark:border-slate-800 overflow-hidden shrink-0">
            <img 
              src="https://i.pravatar.cc/150?u=alexrivera" 
              alt="Alex Rivera" 
              className="h-full w-full object-cover" 
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">Alex Rivera</p>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-tight">Admin Account</p>
          </div>
          <NavLink to="/login" className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-all">
            <LogOut size={18} />
          </NavLink>
        </div>
      </div>
    </div>
  )
}

export default Sidebar