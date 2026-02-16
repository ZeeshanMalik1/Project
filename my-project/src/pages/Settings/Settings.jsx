import React from 'react'
import { Info, Image as ImageIcon, Upload, Save, ChevronRight, Globe, Shield, Bell } from 'lucide-react'

const Settings = () => {
  const sidebarLinks = [
    { label: 'General', active: true, icon: Info },
    { label: 'About', active: false, icon: Globe },
    { label: 'Contact', active: false, icon: Shield },
    { label: 'SEO Config', active: false, icon: Bell },
  ]

  return (
    <div className="flex flex-col space-y-8">
      <div className="shrink-0">
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Website Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Manage global configuration and assets.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-64 space-y-1 shrink-0">
          {sidebarLinks.map((link, i) => (
            <button
              key={i}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                link.active 
                ? 'bg-indigo-50 text-indigo-600 shadow-sm' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <link.icon size={18} />
                {link.label}
              </div>
              {link.active && <ChevronRight size={14} />}
            </button>
          ))}
        </div>

        <div className="flex-1 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col overflow-hidden">
          <div className="p-8 space-y-8">
            <section>
              <h2 className="text-lg font-bold text-slate-800 mb-6">General Information</h2>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Website Name</label>
                <div className="w-full max-w-md px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium">
                   Switch2iTech
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-xl font-bold text-slate-800">Website Logo</h2>
              <div className="border-t border-slate-100 w-full"></div>
              
              <div className="flex flex-col sm:flex-row items-center gap-8 bg-slate-50/50 p-6 rounded-2xl border border-dashed border-slate-200">
                <div className="h-24 w-24 bg-white rounded-2xl flex items-center justify-center border border-slate-100 shadow-sm overflow-hidden shrink-0">
                   <ImageIcon size={32} className="text-slate-300" />
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-col gap-1">
                    <button className="flex items-center justify-center sm:justify-start gap-2 text-indigo-600 font-bold text-sm hover:text-indigo-700 cursor-pointer group">
                      <Upload size={18} className="group-hover:-translate-y-1 transition-transform" />
                      Upload new logo
                    </button>
                    <p className="text-xs text-slate-400 font-medium mt-1">
                      Recommended 512x512px. PNG/JPG
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="p-6 bg-slate-50/80 border-t border-slate-100 flex justify-end">
            <button className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 rounded-xl text-sm font-bold text-white hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95 cursor-pointer">
              <Save size={18} />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings