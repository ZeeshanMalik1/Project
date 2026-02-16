import React from 'react'
import { Pencil, Star, Trash2, Check, X, ChevronLeft, ChevronRight } from 'lucide-react'

const Main = () => {
  const testimonials = [
    {
      name: 'Sarah Jenkins',
      role: 'Creative Director',
      company: 'Pixelflow',
      theory: 'Switch2itech has completely transformed our workflow. The CMS is incredibly intuitive, making content updates a breeze for our entire team. We have seen a 40% increase in productivity since the switch.',
      status: 'Published',
      img: '/Images/Testimonials/person1.png',
      socialImg: '/Images/Testimonials/Full.png'
    },
    {
      name: 'Dr. Elena Rodriguez',
      role: 'Marketing Head',
      company: 'Global Corp',
      theory: 'The analytics dashboard alone is worth the investment. We can finally track engagement at a granular level. The Switch2itech support team has also been exceptional, responding to our queries within minutes. Highly recommended for enterprise-level operations that need agility.',
      status: 'Published',
      img: '/Images/Testimonials/person2.png',
      socialImg: '/Images/Testimonials/Full.png',
      isMiddleTop: true, 
      hasYellowStarBox: true 
    },
    {
      name: 'Jasmine Low',
      role: 'Shop Manager',
      company: 'Trendify',
      theory: "Managing inventory and customer reviews through one single interface has saved me hours every week. The UI is clean and doesn't have any unnecessary bloat.",
      status: 'Published',
      img: '/Images/Client/person1.png',
      socialImg: '/Images/Testimonials/Full.png'
    },
    {
      name: 'Alex Rivera',
      role: 'Founder',
      company: 'TechSolutions',
      theory: 'Impressive depth of features. Still testing the automation modules but so far it looks promising for our scale. ',
      status: 'Pending Approval',
      img: '/Images/Testimonials/person3.png',
      socialImg: '/Images/Testimonials/Almost.png'
    },
    {
      name: 'Michael Vance',
      role: 'Sr. Developer',
      company: 'OpenCloud',
      theory: 'The API documentation is first-class. Integrating Switch2itech into our existing tech stack was seamless and took half the time we anticipated.',
      status: 'Published',
      img: '/Images/Client/person3.png',
      socialImg: '/Images/Testimonials/Almost.png',
      isMiddleBottom: true 
    },
    {
      name: 'David Smith',
      role: 'Freelance UX',
      company: '',
      theory: 'Great for basic sites, but wish there were more custom animation options built-in.',
      status: 'Published',
      img: '/Images/Testimonials/DS.png',
      socialImg: '/Images/Testimonials/Half.png'
    }
  ]

  const Card = ({ item }) => (
    <div 
      className={`bg-white rounded-3xl border-2 border-slate-100 shadow-sm p-6 flex flex-col justify-between transition-all mb-6
        ${item.isMiddleTop ? 'md:min-h-[400px]' : 'md:min-h-[260px]'}
      `}
    >
      <div>
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-3">
            <img src={item.img} alt={item.name} className="w-12 h-12 rounded-full object-cover border-2 border-slate-50" />
            <div className="flex flex-col">
              <h4 className="font-bold text-slate-800 text-sm leading-tight">{item.name}</h4>
              <p className="text-[11px] text-slate-500 font-medium leading-tight mt-0.5">{item.role}</p>
              {item.company && <p className="text-[11px] text-slate-400 leading-tight">{item.company}</p>}
            </div>
          </div>
          <img src={item.socialImg} alt="platform" className="w-20 h-5 object-contain opacity-60" />
        </div>

        <p className="text-xs text-slate-600 leading-relaxed mb-6 italic">
          "{item.theory}"
        </p>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <div className={`px-3 py-1.5 rounded-xl text-[10px] font-bold border-2
          ${item.status === 'Published' 
            ? 'bg-green-50 text-green-600 border-green-100' 
            : 'bg-amber-50 text-amber-600 border-amber-100'}`}
        >
          {item.status}
        </div>

        <div className="flex items-center gap-1">
          {item.status === 'Pending Approval' ? (
            <>
              <button className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition-colors">
                <Check size={18} />
              </button>
              <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                <Pencil size={18} />
              </button>
              <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                <X size={18} />
              </button>
            </>
          ) : (
            <>
              <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                <Pencil size={18} />
              </button>
              <button className={`p-2 transition-all rounded-lg ${item.hasYellowStarBox ? 'bg-amber-400 text-white shadow-sm' : 'text-amber-500 hover:bg-amber-50'}`}>
                <Star size={18} fill={item.hasYellowStarBox ? "white" : "none"} />
              </button>
              <button className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors">
                <Trash2 size={18} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex flex-col gap-12 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 items-start">
        {/* Column 1: Sarah and Alex */}
        <div className="flex flex-col">
          <Card item={testimonials[0]} />
          <Card item={testimonials[3]} />
        </div>

        {/* Column 2: Dr. Elena and Michael */}
        <div className="flex flex-col">
          <Card item={testimonials[1]} />
          <Card item={testimonials[4]} />
        </div>

        {/* Column 3: Jasmine and David */}
        <div className="flex flex-col">
          <Card item={testimonials[2]} />
          <Card item={testimonials[5]} />
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-12">
        <div className="flex flex-col">
          <p className="text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-800">1-12</span> of <span className="font-semibold text-slate-800">1,240</span>
          </p>
          <p className="text-sm text-slate-500 leading-none">results</p>
        </div>

        <div className="flex items-center gap-2">
          <button className="w-9 h-9 flex items-center justify-center rounded-xl border-2 border-slate-100 text-slate-400 hover:bg-slate-50 transition-colors">
            <ChevronLeft size={18} />
          </button>
          
          <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-blue-600 text-white font-bold text-xs shadow-lg shadow-blue-100">1</button>
          <button className="w-9 h-9 flex items-center justify-center rounded-xl border-2 border-slate-100 text-slate-600 text-xs font-medium hover:bg-slate-50 transition-colors">2</button>
          <button className="w-9 h-9 flex items-center justify-center rounded-xl border-2 border-slate-100 text-slate-600 text-xs font-medium hover:bg-slate-50 transition-colors">3</button>
          
          <span className="text-slate-400 px-1 font-bold">...</span>
          
          <button className="w-9 h-9 flex items-center justify-center rounded-xl border-2 border-slate-100 text-slate-600 text-xs font-medium hover:bg-slate-50 transition-colors">104</button>
          
          <button className="w-9 h-9 flex items-center justify-center rounded-xl border-2 border-slate-100 text-slate-400 hover:bg-slate-50 transition-colors">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Main