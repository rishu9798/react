import React from 'react'

function Nav2(props) {
  return (
    <div className='nav2'>
        <h1>home</h1>
        <h1>contact</h1>
        <h1>services</h1>
        <h1>product</h1>
        <h1>{props.theme}</h1>
    </div>
  )
}

export default Nav2