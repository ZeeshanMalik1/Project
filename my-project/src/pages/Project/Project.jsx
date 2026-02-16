import React from 'react'
import Top from './Top'
import Main from './Main'
import Bottom from './Bottom'

const Project = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-6 pb-6 md:px-8 md:pb-8">
      <div className="max-w-7xl mx-auto flex flex-col">
        {/* Top Section - No top padding/margin here */}
        <section>
          <Top />
        </section>

        {/* Main Section - Margin only on top of this element */}
        <section className="mt-8">
          <Main />
        </section>

        {/* Bottom Section - Margin only on top of this element */}
        <section className="mt-8">
          <Bottom />
        </section>
      </div>
    </div>
  )
}

export default Project