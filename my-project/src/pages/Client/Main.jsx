import React from 'react'
import { MoreVertical, Phone, ChevronLeft, ChevronRight } from 'lucide-react'

const Main = () => {
  const clients = [
    {
      name: 'TechFlow Solutions Inc.',
      email: 'alex@techflow.com',
      phone: '555-0123',
      img: '/Images/Client/person1.png',
      projects: 5,
      status: 'Active',
      statusColor: 'text-green-500 bg-green-50'
    },
    {
      name: 'Aura Design Studio',
      email: 'sarah.j@aurastudio.com',
      phone: '555-8821',
      img: '/Images/Client/person2.png',
      projects: 12,
      status: 'Active',
      statusColor: 'text-green-500 bg-green-50'
    },
    {
      name: 'Blue Ridge Logistics',
      email: 'm.bennett@blueridge.com',
      phone: '555-0909',
      img: '/Images/Client/MB.png',
      projects: 2,
      status: 'Inactive',
      statusColor: 'text-blue-400 bg-blue-50'
    },
    {
      name: 'Global Reach Media',
      email: 'elena@globalreach.com',
      phone: '555-1212',
      img: '/Images/Client/person3.png',
      projects: 8,
      status: 'Active',
      statusColor: 'text-green-500 bg-green-50'
    },
    {
      name: 'Peak Financials',
      email: 'david.chen@peakfin.com',
      phone: '555-3344',
      img: '/Images/Client/person4.png',
      projects: 3,
      status: 'Active',
      statusColor: 'text-green-500 bg-green-50'
    },
    {
      name: 'Swift Retail Group',
      email: 'I.fisher@swiftretail.com',
      phone: '555-7788',
      img: '/Images/Client/LF.png',
      projects: 1,
      status: 'Inactive',
      statusColor: 'text-blue-400 bg-blue-50'
    }
  ]

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {clients.map((client, index) => (
          <div key={index} className="bg-white rounded-3xl border-2 border-slate-100 shadow-sm p-6 flex flex-col">
            
            {/* Top Section with Image and Dots - Added mb-6 for more gap below */}
            <div className="flex justify-between items-start mb-6">
              <img src={client.img} alt="logo" className="w-12 h-12 rounded-xl object-contain" />
              <button className="text-slate-400 hover:text-slate-600 transition-colors">
                <MoreVertical size={20} />
              </button>
            </div>

            <h3 className="mt-8 text-lg font-bold text-slate-800 mb-2 leading-tight">
              {client.name}
            </h3>

            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-slate-500">
                <span className="text-lg font-medium text-slate-400 leading-none">@</span>
                <span className="text-xs truncate">{client.email}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <Phone size={14} className="text-slate-400" />
                <span className="text-xs">{client.phone}</span>
              </div>
            </div>

            <hr className="border-slate-100 mb-4" />

            <div className="flex items-center justify-between">
              <div className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-lg border border-blue-100">
                {client.projects} Projects
              </div>
              <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full ${client.statusColor}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${client.status === 'Active' ? 'bg-green-500' : 'bg-blue-400'}`} />
                <span className="text-[10px] font-bold">{client.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-2">
        <div className="flex flex-col">
          <p className="text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-800">1 to 6</span> of <span className="font-semibold text-slate-800">1,248</span>
          </p>
          <p className="text-sm text-slate-500 leading-none">clients</p>
        </div>

        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 transition-colors">
            <ChevronLeft size={16} />
          </button>
          
          <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-600 text-white font-bold text-xs shadow-md shadow-blue-200">1</button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 text-xs font-medium hover:bg-slate-50">2</button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 text-xs font-medium hover:bg-slate-50">3</button>
          
          <span className="text-slate-400 px-1">...</span>
          
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 text-xs font-medium hover:bg-slate-50">12</button>
          
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 transition-colors">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Main