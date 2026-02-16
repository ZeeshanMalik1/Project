import React from 'react'

const Top = () => {
  const stats = [
    {
      label: 'Total Testimonials',
      value: '1,240',
      change: '+12%',
      changeColor: 'text-green-500 bg-green-50',
      img: '/Images/Testimonials/person.png'
    },
    {
      label: 'Average Rating',
      value: '4.8/5.0',
      change: null,
      img: '/Images/Testimonials/star.png'
    },
    {
      label: 'Published Count',
      value: '1,180',
      change: '95%',
      changeColor: 'text-green-500 bg-green-50',
      img: '/Images/Testimonials/tick.png'
    },
    {
      label: 'Pending Approval',
      value: '60',
      change: 'Action Req.',
      changeColor: 'text-orange-500 bg-orange-50',
      img: '/Images/Testimonials/timer.png'
    }
  ]

  const filters = ['All', 'Published', 'Pending', 'Featured']

  return (
    <div className="flex flex-col gap-8">
      {/* 4 Stats Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-3xl border-2 border-slate-100 shadow-sm flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <img src={stat.img} alt={stat.label} className="w-10 h-10 object-contain" />
              {stat.change && (
                <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${stat.changeColor}`}>
                  {stat.change}
                </span>
              )}
            </div>
            <h2 className="text-2xl font-bold text-slate-800 leading-none mb-1">
              {stat.value}
            </h2>
            <p className="text-sm font-medium text-slate-500">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Filter Buttons */}
      <div className="flex items-center gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border-2 
              ${filter === 'All' 
                ? 'bg-slate-900 text-white border-slate-900' 
                : 'bg-white text-slate-500 border-slate-100 hover:border-slate-200'
              }`}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Top