import React from 'react'
import { Plus } from 'lucide-react'

const Header = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Client Testimonials
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Manage and curate customer social proof across your platform.
        </p>
      </div>

      <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-md shadow-blue-100 shrink-0">
        <Plus size={18} />
        Add Testimonial
      </button>
    </div>
  )
}

export default Header