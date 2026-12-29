import { GraduationCap } from 'lucide-react'
import React from 'react'

function Navbar() {
  return (
    <div className='flex items-center p-2 bg-blue-200'>
       <div className=' bg-blue-600 p-3 rounded-md'>
         <GraduationCap className='text-white'/>
       </div>
      <div className='p-3 '>
        <p className='text-2xl font-bold  '>Student Management</p>
        <p className='font-light '>manage your student records </p>
      </div>
    </div>
  )
}

export default Navbar
