import React from 'react'
import { Building2, Calendar, Plus } from 'lucide-react'

const Bottom = () => {
  const projects = [
    {
      title: 'Nova CRM Dashboard',
      client: 'Global Nexus Ltd.',
      tags: ['React', 'Node.js', 'AWS'],
      progress: 75,
      date: 'Oct 12, 2024',
      cover: '/Images/Project/One.png',
      team: [
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop',
        'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=50&h=50&fit=crop'
      ],
      extra: '+2'
    },
    {
      title: 'Zenith E-Commerce',
      client: 'ZenRetail Co.',
      tags: ['Flutter', 'Firebase'],
      progress: 92,
      date: 'Sep 28, 2024',
      cover: '/Images/Project/Second.png',
      team: [
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop',
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop'
      ],
      extra: null
    },
    {
      title: 'Vortex Analytics',
      client: 'DataPulse Inc.',
      tags: ['Python', 'D3.js', 'SQL'],
      progress: 100,
      date: 'Aug 15, 2024',
      cover: '/Images/Project/Third.png',
      team: [
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop',
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop'
      ],
      extra: null
    },
    {
      title: 'SwiftTask Web App',
      client: 'Momentum Dev.',
      tags: ['Next.js', 'Tailwind'],
      progress: 60,
      date: 'Jan 1, 2024',
      cover: '/Images/Project/Fourth.png',
      team: [
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=50&h=50&fit=crop',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop'
      ],
      extra: null
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {projects.map((item, index) => (
        <div key={index} className="bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col overflow-hidden">
          {/* Full Width Cover Image Container */}
          <div className="w-full h-40 bg-slate-50 overflow-hidden">
            <img 
              src={item.cover} 
              alt={item.title} 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Content Container with Padding */}
          <div className="p-6 flex flex-col flex-1">
            <h3 className="text-lg font-bold text-slate-800">{item.title}</h3>
            
            <div className="flex items-center gap-2 text-slate-400 mt-1 mb-3">
              <Building2 size={14} />
              <span className="text-xs font-medium">{item.client}</span>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {item.tags.map((tag, i) => (
                <span 
                  key={i} 
                  className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-lg border border-blue-100"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-700">Progress</span>
                <span className="text-xs font-bold text-blue-600">{item.progress}%</span>
              </div>
              <div className="w-full h-2 bg-blue-50 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-700 to-blue-400"
                  style={{ width: `${item.progress}%` }}
                ></div>
              </div>
            </div>

            <hr className="border-slate-50 mb-4 mt-auto" />

            <div className="flex items-center justify-between">
              <div className="flex items-center -space-x-2">
                {item.team.map((img, i) => (
                  <img key={i} src={img} alt="member" className="w-7 h-7 rounded-full border-2 border-white object-cover shadow-sm" />
                ))}
                {item.extra && (
                  <div className="w-7 h-7 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-500">
                    {item.extra}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <Calendar size={14} />
                <span className="text-[11px] font-medium">{item.date}</span>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button className="bg-white rounded-3xl p-6 border-2 border-dashed border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/30 transition-all group flex flex-col items-center justify-center text-center cursor-pointer">
        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-4 group-hover:bg-indigo-100 transition-colors">
          <Plus className="text-slate-400 group-hover:text-indigo-600" />
        </div>
        <h3 className="text-lg font-bold text-slate-800">Add new project</h3>
        <p className="text-sm text-slate-400 mt-2">
          Quickly create a new workspace for your new Projects..
        </p>
      </button>
    </div>
  )
}

export default Bottom