import React from 'react'
import Header from './Header'
import Top from './Top'
import Main from './Main'

const Testimonials = () => {
  return (
    <div>
      <Header />
      <div className="flex flex-col gap-y-10">
        <Top />
        <Main />
      </div>
    </div>
  )
}

export default Testimonials