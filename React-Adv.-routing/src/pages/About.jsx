import React from 'react'
import { useNavigate } from 'react-router-dom'

function About() {
  const Navigate = useNavigate()
  const HomePage = ()=>{
     Navigate('/')
  }
  return (
    <div>
        <h1>About page</h1>
        <button className='bg-amber-400 px-5 py-2 m-2 rounded cursor-pointer active:scale-90'
        onClick={HomePage}
        >home
        </button>



        <button onClick={()=>{
    Navigate(-1)
  }} 
  className='bg-amber-400 px-5 py-2 m-2 rounded cursor-pointer active:scale-90'>
     Back

  </button>
    </div>
  )
}

export default About