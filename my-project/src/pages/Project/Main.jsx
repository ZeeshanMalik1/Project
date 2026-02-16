import React from 'react'

const Main = () => {
  const tabs = [
    { label: 'All Projects', active: true },
    { label: 'Active', active: false },
    { label: 'In Review', active: false },
    { label: 'Completed', active: false },
  ]

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-2 flex items-center justify-between">
      <div className="flex items-center gap-2">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              tab.active
                ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Main