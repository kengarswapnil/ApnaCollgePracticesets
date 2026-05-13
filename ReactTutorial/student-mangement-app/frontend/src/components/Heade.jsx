import React from 'react'

const Heade = ({Student}) => {
  return (
    <div>
      <div className='d-flex justify-content-between bg-primary'>
      <h1 className=' text-light p-3'>Student Dashboard</h1>
     <h4><span class="badge text-bg-secondary m-4">Total Students:{Student.length }</span></h4>
      </div>
    </div>
  )
}

export default Heade
