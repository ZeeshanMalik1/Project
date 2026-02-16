import React from 'react'
import { Search, Pencil, Trash2, Mail } from 'lucide-react'

const Main = () => {
  const members = [
    { name: 'Alex Rivera', email: 'alex@company.com', role: 'Developer', team: 'Tech Ops', status: 'Active', img: 'https://i.pravatar.cc/150?u=1' },
    { name: 'Sarah Chen', email: 'sarah@company.com', role: 'UI Designer', team: 'Creative', status: 'Active', img: 'https://i.pravatar.cc/150?u=2' },
    { name: 'James Wilson', email: 'james@company.com', role: 'Manager', team: 'Marketing', status: 'Active', img: 'https://i.pravatar.cc/150?u=3' },
    { name: 'Elena Frost', email: 'elena@company.com', role: 'Intern', team: 'Tech Ops', status: 'Active', img: 'https://i.pravatar.cc/150?u=4' },
    { name: 'Mike Ross', email: 'mike@company.com', role: 'Developer', team: 'Product', status: 'Active', img: 'https://i.pravatar.cc/150?u=5' },
    { name: 'Lisa Kim', email: 'lisa@company.com', role: 'Developer', team: 'Tech Ops', status: 'Active', img: 'https://i.pravatar.cc/150?u=6' },
    { name: 'David Vane', email: 'david@company.com', role: 'Lead', team: 'Creative', status: 'Active', img: 'https://i.pravatar.cc/150?u=7' },
    { name: 'Sonia Geller', email: 'sonia@company.com', role: 'Intern', team: 'Marketing', status: 'Active', img: 'https://i.pravatar.cc/150?u=8' },
    { name: 'Peter Parker', email: 'peter@company.com', role: 'Developer', team: 'Tech Ops', status: 'Active', img: 'https://i.pravatar.cc/150?u=9' },
    { name: 'Bruce Wayne', email: 'bruce@company.com', role: 'Director', team: 'Product', status: 'Active', img: 'https://i.pravatar.cc/150?u=10' },
  ]

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">All Members</h2>
          <p className="text-sm text-slate-500">Manage your team members and their roles.</p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by name, role, team..." 
            className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-80 transition-all"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Name & Email</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Role</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Team</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {members.map((member, i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={member.img} alt="" className="h-10 w-10 rounded-full object-cover border border-slate-200 shadow-sm" />
                    <div>
                      <p className="text-sm font-bold text-slate-800">{member.name}</p>
                      <p className="text-xs text-slate-400 flex items-center gap-1">
                        <Mail size={12} /> {member.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-600 font-medium">{member.role}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-500">{member.team}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-bold border border-emerald-100">
                    <div className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    {member.status}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all cursor-pointer">
                      <Pencil size={16} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all cursor-pointer">
                      <Trash2 size={16} />
                    </button>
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

export default Main