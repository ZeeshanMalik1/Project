import React from 'react'
import { Search, Star, StarHalf } from 'lucide-react'

const Top = () => {
  const stats = [
    {
      label: 'Total clients',
      value: '1,248',
      subtext: '',
      imgUrl: '/Images/Client/People.png',
      extraValueImg: '/Images/Client/12.png',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Active Projects',
      value: '84',
      subtext: 'Ongoing',
      imgUrl: '/Images/Client/Office.png',
      bgColor: 'bg-emerald-50'
    },
    {
      label: 'Client satisfaction',
      value: '4.8',
      subtext: '',
      imgUrl: '/Images/Client/Star.png',
      bgColor: 'bg-amber-50'
    }
  ]

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            
            <div className={`w-14 h-14 rounded-2xl ${stat.bgColor} flex items-center justify-center shrink-0`}>
              {stat.imgUrl ? (
                <img src={stat.imgUrl} alt={stat.label} className="w-8 h-8 object-contain" />
              ) : (
                <div className="text-[10px] text-slate-400">IMG</div>
              )}
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-sm font-medium text-slate-500 leading-tight mb-1">{stat.label}</p>
              
              <div className="flex items-end gap-2">
                <h2 className="text-2xl font-bold text-slate-800 leading-none">{stat.value}</h2>
                
                {/* Lowered extra image in first box */}
                {stat.extraValueImg && index === 0 && (
                  <img 
                    src={stat.extraValueImg} 
                    alt="stat-icon" 
                    className="w-8 h-5 object-contain mb-0.5" 
                  />
                )}

                {/* Stars for 3rd box */}
                {stat.label === 'Client satisfaction' && (
                  <div className="flex items-center gap-0.5 mb-1">
                    {[...Array(4)].map((_, i) => (
                      <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                    ))}
                    <StarHalf size={14} className="fill-amber-400 text-amber-400" />
                  </div>
                )}

                {/* Lowered "Ongoing" text in second box */}
                {stat.subtext && (
                  <span className="text-xs font-medium text-slate-400 mb-0.5 whitespace-nowrap">
                    {stat.subtext}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="relative w-full">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          placeholder="Search by name, company or email..."
          className="w-150 bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all shadow-sm"
        />
      </div>
    </div>
  )
}

export default Top