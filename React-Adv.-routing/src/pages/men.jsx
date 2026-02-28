import React from 'react'
 import { useNavigate } from 'react-router-dom'
function Men() {
  const Navigate = useNavigate()
      const HomePage = ()=>{
         Navigate('/')
      }
  return (
    <div>
        <h1>men</h1>
<button 
onClick={HomePage} className='bg-amber-400 px-5 py-2 m-2 rounded cursor-pointer active:scale-90'>
  Home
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

export default Men