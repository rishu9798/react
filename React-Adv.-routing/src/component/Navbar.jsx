import React from 'react'
import Fotter from './Fotter'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className=' text-2xl flex py-4 px-8 bg-blue-800 items-center justify-between'>
        <h2>Pakistan</h2>
        
        <div className='flex gap-8 text-2xl'>
      <Link to='/'>Home</Link>
      <Link to='/about'>About</Link>
      <Link to='/contact'>contact</Link>
      <Link to='/product'>product</Link>
    <Link to='/course'>course</Link>

        </div>
    </div>
  )
}

export default Navbar