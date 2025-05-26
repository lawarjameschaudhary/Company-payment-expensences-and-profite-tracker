import React from 'react'
import Report from './Report'

function Home() {
  return (
    <div className='py-4 px-5'>
      <Report
  income={100000}
  expense={25000}
  profit={75000}
  growth={12.5}
/>

    </div>
  )
}

export default Home