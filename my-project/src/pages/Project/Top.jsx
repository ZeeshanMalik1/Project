import React from 'react'

const Top = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
          Projects Management
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage and track your active business projects
        </p>
      </div>
    </div>
  )
}

export default Top