import React from 'react'

const Bottom = () => {
  const projects = [
    {
      name: 'Enterprise CRM Revamp',
      client: 'Global Tech Solutions',
      priority: { label: 'High', color: 'text-red-500' },
      status: { label: 'In progress', color: 'bg-blue-500' },
      deadline: 'Oct 12, 2023',
      team: [
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop',
        'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=50&h=50&fit=crop',
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop'
      ],
      extra: '+3'
    },
    {
      name: 'Cloud Migration Phase 2',
      client: 'Nexus Logistics',
      priority: { label: 'Medium', color: 'text-orange-500' },
      status: { label: 'Planning', color: 'bg-emerald-500' },
      deadline: 'Nov 05, 2023',
      team: [
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop',
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop'
      ],
      extra: null
    }
  ]

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between p-8 border-b border-slate-50">
        <h2 className="text-xl font-bold text-slate-800">Recent Project Activity</h2>
        <button className="text-sm font-bold text-blue-600 hover:text-blue-700 cursor-pointer">
          View all Projects
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-slate-400 text-[10px] uppercase tracking-wider border-b border-slate-50">
              <th className="px-8 py-4 font-bold">Project Name</th>
              <th className="px-8 py-4 font-bold">Client</th>
              <th className="px-8 py-4 font-bold">Priority</th>
              <th className="px-8 py-4 font-bold">Status</th>
              <th className="px-8 py-4 font-bold">Deadline</th>
              <th className="px-8 py-4 font-bold">Team</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {projects.map((project, index) => (
              <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-5 text-sm font-bold text-slate-800">{project.name}</td>
                <td className="px-8 py-5 text-sm text-slate-500">{project.client}</td>
                <td className="px-8 py-5">
                  <span className={`text-sm font-bold ${project.priority.color}`}>
                    {project.priority.label}
                  </span>
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${project.status.color}`}></div>
                    <span className="text-sm text-slate-600">{project.status.label}</span>
                  </div>
                </td>
                <td className="px-8 py-5 text-sm text-slate-500">{project.deadline}</td>
                <td className="px-8 py-5">
                  <div className="flex items-center -space-x-2">
                    {project.team.map((img, i) => (
                      <img 
                        key={i} 
                        src={img} 
                        alt="member" 
                        className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm" 
                      />
                    ))}
                    {project.extra && (
                      <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-500 shadow-sm">
                        {project.extra}
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Bottom