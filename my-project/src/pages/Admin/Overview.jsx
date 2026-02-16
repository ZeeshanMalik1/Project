import React from 'react'
import Top from './Top'
import Main from './Main'
import Bottom from './Bottom'

const Overview = () => {
  return (
    <div className="min-h-screen bg-slate-50 p-8 space-y-8">
      <Top />
      <Main />
      <Bottom />
    </div>
  )
}

export default Overview