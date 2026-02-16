import React from 'react'
import Header from './Header'
import Top from './Top'
import Main from './Main'

const Client = () => {
  return (
    <div>
      <Header />
      <Top />
      <div className="mt-10">
        <Main />
      </div>
    </div>
  )
}

export default Client