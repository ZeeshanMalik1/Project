import React from 'react'

const Top = () => {
  const stats = [
    {
      title: 'Total Projects',
      value: '156',
      label: '12%',
      hasLabelImg: true,
      mainImg: '/Images/Dashboard/Browser.png',
      labelImg: '/Images/Dashboard/Arrow.png',
      color: 'text-blue-600',
      labelColor: 'text-emerald-600 bg-emerald-50'
    },
    {
      title: 'Active Clients',
      value: '89',
      label: '5%',
      hasLabelImg: true,
      mainImg: '/Images/Dashboard/Person.png',
      labelImg: '/Images/Dashboard/Arrow.png',
      color: 'text-indigo-600',
      labelColor: 'text-emerald-600 bg-emerald-50'
    },
    {
      title: 'Total Testimonials',
      value: '234',
      label: 'Steady',
      hasLabelImg: false,
      mainImg: '/Images/Dashboard/Star.png',
      labelImg: '',
      color: 'text-orange-500',
      labelColor: 'text-slate-500 bg-slate-100'
    },
    {
      title: 'Total Revenue',
      value: '$125,450',
      label: '18%',
      hasLabelImg: true,
      mainImg: '/Images/Dashboard/Cash.png',
      labelImg: '/Images/Dashboard/Arrow.png',
      color: 'text-amber-600',
      labelColor: 'text-emerald-600 bg-emerald-50'
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group cursor-default"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
              <img 
                src={stat.mainImg} 
                alt={stat.title} 
                className="w-8 h-8 object-contain" 
              />
            </div>
            <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${stat.labelColor}`}>
              {stat.hasLabelImg && (
                <img 
                  src={stat.labelImg} 
                  alt="trend" 
                  className="w-3 h-3 object-contain" 
                />
              )}
              <span className="text-[10px] font-bold uppercase tracking-wider">{stat.label}</span>
            </div>
          </div>
          
          <div>
            <p className="text-slate-500 text-sm font-medium tracking-wide">
              {stat.title}
            </p>
            <h3 className="text-3xl font-extrabold text-slate-900 mt-1">
              {stat.value}
            </h3>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Top