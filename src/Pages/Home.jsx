import React from 'react'
import Report from '../Components/Report'

function Home() {
  return (
    <div className='px-10 py-10'>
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