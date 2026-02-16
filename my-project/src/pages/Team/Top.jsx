import React from 'react'
import { PlusCircle, UserPlus } from 'lucide-react'

const Top = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
          Team Management
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Create teams and assign members to manage projects effectively.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all cursor-pointer shadow-sm active:scale-95">
          <UserPlus size={18} className="text-indigo-600" />
          Team Member
        </button>
        
        <button className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 rounded-xl text-sm font-semibold text-white hover:bg-indigo-700 transition-all cursor-pointer shadow-lg shadow-indigo-100 active:scale-95">
          <PlusCircle size={18} />
          Create Team
        </button>
      </div>
    </div>
  )
}

export default Top