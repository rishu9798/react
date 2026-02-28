import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Course() {
  return (
    <div>
        <h1>Course</h1>
        <div>
        <Link to='About'>About</Link>
        </div>
        {/* <Outlet/> */}
    </div>
  )
}

export default Course