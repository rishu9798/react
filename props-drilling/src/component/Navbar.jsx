import React from 'react'

function Navbar(props) {
    console.log(props)

    const changeTheme= ()=>{
        props.setTheme("Dark")
        if(props.theme == 'Dark'){
            props.setTheme('Light')
        }
    }
  return (
    <div>
        {/* Navbar */}
        <button onClick={changeTheme}>change color</button>
    </div>
  )
}

export default Navbar