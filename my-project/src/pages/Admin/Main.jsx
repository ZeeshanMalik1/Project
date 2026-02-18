import React from 'react'

const Main = () => {
  const chartData = [20, 45, 28, 80, 55, 90, 65, 85];
  
  const points = chartData.map((val, i) => {
    const x = (i / (chartData.length - 1)) * 100;
    const y = 100 - val; 
    return `${x},${y}`;
  }).join(' ');

  const areaPoints = `0,100 ${points} 100,100`;

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="lg:w-[70%] bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Projects & Revenue Overview</h2>
            <p className="text-sm text-slate-500 mt-1">Monthly breakdown of output vs earnings</p>
          </div>
          <button className="px-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 cursor-pointer">
            Last 12 Months
          </button>
        </div>

        <div className="relative h-64 w-full">
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none py-2">
            {[1, 2, 3, 4, 5].map((_, i) => (
              <div key={i} className="w-full border-t border-slate-100 h-0"></div>
            ))}
          </div>

          <div className="relative h-full w-full">
            <svg 
              viewBox="0 0 100 100" 
              className="w-full h-full preserve-3d" 
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>
              
              <polygon
                points={areaPoints}
                fill="url(#gradient)"
              />
              
              <polyline
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
                vectorEffect="non-scaling-stroke"
              />

              {chartData.map((val, i) => (
                <circle
                  key={i}
                  cx={(i / (chartData.length - 1)) * 100}
                  cy={100 - val}
                  r="3"
                  className="fill-white stroke-blue-500 stroke-[2px]"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
          </div>

          <div className="flex justify-between mt-6">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'].map((month) => (
              <span key={month} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider w-0 flex justify-center whitespace-nowrap">
                {month}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:w-[30%] bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-8">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Quick Statistics</h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex items-center justify-center shrink-0">
            <svg className="w-14 h-14 transform -rotate-90">
              <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-100" />
              <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="4" fill="transparent" strokeDasharray={150} strokeDashoffset={150 - (150 * 85) / 100} className="text-blue-500" strokeLinecap="round" />
            </svg>
            <span className="absolute text-xs font-bold text-slate-700">85%</span>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">Completion Range</p>
            <p className="text-xs text-slate-500">Target goal: 90%</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex items-center justify-center shrink-0">
            <svg className="w-14 h-14 transform -rotate-90">
              <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-100" />
              <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="4" fill="transparent" strokeDasharray={150} strokeDashoffset={150 - (150 * 98) / 100} className="text-emerald-500" strokeLinecap="round" />
            </svg>
            <span className="absolute text-xs font-bold text-slate-700">98%</span>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">Satisfaction Score</p>
            <p className="text-xs text-slate-500">Based on 234 reviews</p>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
          <div className="flex justify-between items-center mb-4">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Upcoming Milestone</p>
            <span className="text-[10px] font-bold px-2 py-1 bg-blue-100 text-blue-600 rounded-md shrink-0">
              In 3 Days
            </span>
          </div>
          
          <p className="text-sm font-bold text-slate-800 mb-4">Q3 Operational Audit</p>
          
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[65%] rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Main