import React from 'react'
import About from './About'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div><h1>Home</h1>

        <Link to='/about'> go to about</Link>
        <br/>
        <Link to ='/contact'>contact</Link>
    </div>
  )
}

export default Home